<script lang="ts" setup>
import { computed, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import {
  NeonButton,
  NeonButtonColor,
  NeonButtonStyle,
  NeonCard,
  NeonCardBody,
  NeonCardHeader,
  NeonInline,
  NeonLabel,
  NeonLabelColor,
  NeonLabelSize,
  NeonLayoutSize,
  NeonStack,
} from '@/neon';
import { SupportingClassesDocs } from '@/app/SupportingClassesDocs';
import type { BlockTag, DeclarationReflection, SomeType } from 'typedoc';

const route = useRoute();
const classDocs = ref<DeclarationReflection | null>(null);
const classType = ref<string>('');
const isEnum = ref<boolean>(false);
const isModel = ref<boolean>(false);
const isUtility = ref<boolean>(false);
const ghLink = ref<string | undefined>(undefined);

const isClassEnum = (doc: DeclarationReflection | null) => doc?.groups.find((group) => group.title === 'Enumerations');

watch(
  () => route.path,
  (to) => {
    const [_blank, ct, ...rest] = to.split('/');

    switch (ct) {
      case 'model':
        classType.value = 'Model';
        isUtility.value = false;
        isModel.value = true;
        isEnum.value = false;
        break;
      case 'utils':
        classType.value = 'Utility';
        isUtility.value = true;
        isModel.value = false;
        isEnum.value = false;
        break;
    }

    const className = rest.pop() || null;

    if (classType.value && className) {
      classDocs.value = SupportingClassesDocs.getClassDocs(ct, className);

      if (isModel.value && isClassEnum(classDocs.value)) {
        classType.value = 'Enum';
        isEnum.value = true;
        isModel.value = false;
      }

      ghLink.value = `https://github.com/aotearoan/neon/tree/main/src${to}.ts`;
    }
  },
  { immediate: true },
);

const typeAsArray = (modelValue: SomeType) => {
  return `Array&lt;${modelType(modelValue.elementType)}&gt;`;
};

const typeAsUnion = (modelValueTypes: SomeType[]) => {
  return modelValueTypes.map(modelType).join(' | ');
};

const typeAsLink = (modelValue: SomeType) => {
  if (SupportingClassesDocs.modelList().includes(modelValue.name)) {
    const url = `/model/${modelValue.name}`;
    return `<a href="${url}">${modelValue.name}</a>`;
  }

  return modelValue.name;
};

const modelType = (modelValue?: SomeType): string | null => {
  if (modelValue) {
    if (modelValue.type === 'reflection') {
      if (modelValue.declaration.signatures) {
        const signature = modelValue.declaration.signatures[0];
        return `() => ${signature.type?.name}`;
      } else if (modelValue.declaration.children) {
        const props = modelValue.declaration.children
          .map((child) => `${child.name}: ${modelType(child.type)}`)
          .join(', ');
        return `{ ${props} }`;
      }
    } else if (modelValue.type === 'reference') {
      if (modelValue.typeArguments) {
        return `${modelValue.name}&lt;${typeAsUnion(modelValue.typeArguments)}&gt;`;
      }
      return typeAsLink(modelValue);
    } else if (modelValue.type === 'union') {
      return typeAsUnion(modelValue.types);
    } else if (modelValue.type === 'array') {
      return typeAsArray(modelValue);
    } else if (modelValue.type === 'literal') {
      return `${modelValue.value}`;
    }

    return modelValue.name;
  }

  return null;
};

const modelSummaries = (modelValue: DeclarationReflection) => {
  if (modelValue.comment?.summary) {
    return modelValue.comment.summary;
  } else if (modelValue.type?.declaration?.signatures?.[0]?.comment?.summary) {
    return modelValue.type.declaration.signatures[0].comment.summary;
  }

  return [];
};

const parameters = (parameters: DeclarationReflection[]) => {
  return parameters
    .map((parameter) => {
      if (parameter.defaultValue) {
        return `${parameter.name} = ${parameter.defaultValue}`;
      }

      return `${parameter.name}${parameter.flags.isOptional ? '?' : ''}: ${modelType(parameter.type)}`;
    })
    .join(', ');
};

const enumSignature = (enumValue: DeclarationReflection) => {
  return `${enumValue.name} = '${enumValue.type?.value}'`;
};

const modelSignature = (modelValue: DeclarationReflection) => {
  return `${modelValue.name}${modelValue.flags.isOptional ? '?' : ''}: ${modelType(modelValue.type)};`;
};

const utilSignature = (member: DeclarationReflection) => {
  if (member.signatures?.[0]) {
    // method signature
    const params = member.signatures[0].parameters ? parameters(member.signatures[0].parameters) : '';

    const returnType =
      member.signatures[0].type && member.name !== 'constructor' ? `: ${modelType(member.signatures[0].type)}` : '';

    const sig = `${member.name}(${params})${returnType};`;
    // check rendered length without HTML tags
    const sigLength = sig.replace(/<.+?>/, '').length;

    if (sigLength > 70) {
      const splitParams = params
        .split(', ')
        .map((param) => `&nbsp;&nbsp;${param}`)
        .join(',<br />');
      return `${member.name}(<br />${splitParams},<br />)${returnType};`;
    }

    return sig;
  } else if (member.type) {
    // class field
    if (member.defaultValue && member.defaultValue !== '...') {
      return `${member.name} = ${member.defaultValue};`;
    }

    return `${member.name}${member.flags.isOptional ? '?' : ''}: ${modelType(member.type)};`;
  }
};

const returnTypeSummary = (member: DeclarationReflection) => {
  return member.signatures?.[0]?.comment?.blockTags
    ?.filter((blockTag: BlockTag) => blockTag.tag === '@returns')
    ?.flatMap((blockTag: BlockTag) => blockTag.content);
};

const displayMember = (member: DeclarationReflection) => {
  return member.flags.isPublic && !(member.name === 'constructor' && !member.signatures?.[0]?.parameters);
};

const memberComments = (member: DeclarationReflection) => {
  return member.signatures?.[0].comment?.summary || member.comment?.summary || [];
};

const memberParameters = (member: DeclarationReflection) => {
  return member.signatures?.[0]?.parameters;
};

const apiType = computed<string>(() => {
  if (classDocs.value?.children?.[0]?.variant === 'declaration' && !classDocs.value.children[0]?.children) {
    return 'functions';
  }

  return 'class';
});

const classMembers = computed<DeclarationReflection[]>(() => {
  if (classDocs.value?.children?.[0]?.children) {
    return classDocs.value.children[0]?.children;
  } else if (classDocs.value?.children?.[0]?.variant === 'declaration') {
    return classDocs.value.children;
  }

  return [];
});
</script>

<template>
  <neon-card v-if="classDocs" class="source-page">
    <neon-card-header>
      <neon-inline :gap="NeonLayoutSize.Medium">
        <h1 class="neon-h3">{{ classDocs.name.split('/').pop() }}</h1>
        <neon-button
          :button-style="NeonButtonStyle.Text"
          :circular="true"
          :color="NeonButtonColor.HighContrast"
          :href="ghLink"
          :transparent="true"
          icon="developer-community-github-1"
          title="View on GitHub"
        />
        <neon-label :color="NeonLabelColor.Info" :label="classType" :size="NeonLabelSize.ExtraSmall" />
      </neon-inline>
    </neon-card-header>
    <neon-card-body v-if="classDocs.children?.[0]?.comment">
      <p
        v-for="(summary, index) in classDocs.children?.[0]?.comment?.summary || []"
        :key="index"
        class="source-page__summary"
        v-html="summary.text"
      ></p>
    </neon-card-body>

    <neon-card-body v-if="isEnum">
      <h2 class="neon-h4">Values</h2>
      <neon-stack
        v-for="enumValue in classDocs.children?.[0]?.children || []"
        :key="enumValue.name"
        :gap="NeonLayoutSize.Medium"
        class="source-page__property"
      >
        <div>
          <span class="source-page__property-value" v-html="enumSignature(enumValue)"></span>
          <template v-if="enumValue.comment && enumValue.comment.summary">
            <p
              v-for="(summary, index) in enumValue.comment.summary"
              :key="index"
              class="source-page__property-description"
              v-html="summary.text"
            ></p>
            <hr class="source-page__separator" />
          </template>
        </div>
      </neon-stack>
    </neon-card-body>

    <neon-card-body v-if="isModel">
      <h2 class="neon-h4">Fields</h2>
      <neon-stack
        v-for="modelValue in classDocs.children?.[0]?.children || []"
        :key="modelValue.name"
        :gap="NeonLayoutSize.Medium"
        class="source-page__property"
      >
        <neon-stack v-if="modelValue.name !== 'constructor'" :gap="NeonLayoutSize.Small">
          <neon-inline :gap="NeonLayoutSize.Medium">
            <span class="source-page__property-value" v-html="modelSignature(modelValue)"> </span>
            <neon-label v-if="modelValue.flags.isOptional" :size="NeonLabelSize.ExtraSmall" label="Optional" />
          </neon-inline>
          <p
            v-for="(summary, index) in modelSummaries(modelValue)"
            :key="index"
            class="source-page__property-description"
            v-html="summary.text"
          ></p>
          <hr class="source-page__separator" />
        </neon-stack>
      </neon-stack>
    </neon-card-body>

    <neon-card-body v-if="isUtility">
      <h2 class="neon-h4">{{ apiType === 'class' ? 'Class Member API' : 'Exported Functions API' }}</h2>
      <template v-for="member in classMembers">
        <neon-stack
          v-if="apiType === 'functions' || displayMember(member)"
          :key="member.name"
          :gap="NeonLayoutSize.Medium"
          class="source-page__property"
        >
          <neon-stack :gap="NeonLayoutSize.Small">
            <neon-inline v-if="member.flags" :gap="NeonLayoutSize.Small">
              <neon-label v-if="member.flags.isStatic" :size="NeonLabelSize.ExtraSmall" label="static" />
              <neon-label
                v-if="member.flags.isReadonly"
                :color="NeonLabelColor.Error"
                :size="NeonLabelSize.ExtraSmall"
                label="Read only"
              />
            </neon-inline>
            <span class="source-page__property-value" v-html="utilSignature(member)"></span>
            <p
              v-for="(summary, index) in memberComments(member)"
              :key="index"
              class="source-page__property-description"
              v-html="summary.text"
            ></p>
            <template v-if="returnTypeSummary(member)">
              <span class="source-page__returns-title">Returns</span>
              <p
                v-for="(summary, index) in returnTypeSummary(member)"
                :key="index"
                class="source-page__property-description"
                v-html="summary.text"
              ></p>
            </template>
            <template v-if="memberParameters(member)">
              <span class="source-page__params-title">Parameters</span>
              <ul class="source-page__parameters">
                <li v-for="param in memberParameters(member)" :key="param.name">
                  <span class="source-page__param-name">{{ param.name }}</span>
                  <span class="source-page__param-separator">—</span>
                  <template v-if="param.comment && param.comment.summary">
                    <p
                      v-for="(summary, index) in param.comment.summary"
                      :key="index"
                      class="source-page__property-description"
                      v-html="summary.text"
                    ></p>
                  </template>
                </li>
              </ul>
            </template>
          </neon-stack>
          <hr class="source-page__separator" />
        </neon-stack>
      </template>
    </neon-card-body>
  </neon-card>
</template>

<style lang="scss">
@use '../../../sass/includes/layout';
@use '../../../sass/includes/responsive';

.source-page {
  .source-page__property {
    margin-bottom: var(--neon-space-16);

    &:last-child {
      .source-page__separator {
        display: none;
      }
    }
  }

  &__summary {
    & + .source-page__summary,
    p + p {
      margin-top: var(--neon-space-16);
    }
  }

  &__property-value {
    font-family: var(--neon-font-family-monospaced);
    font-weight: var(--neon-font-weight-medium);
    color: var(--neon-color-info);
  }

  &__property-description {
    font-size: var(--neon-font-size-s);
  }

  .source-page__separator {
    margin: var(--neon-space-8) 0;
  }

  &__param-separator {
    margin: 0 var(--neon-space-8);
  }

  &__param-name {
    font-family: var(--neon-font-family-monospaced);
    font-weight: var(--neon-font-weight-medium);
    color: var(--neon-color-text-tertiary);
  }

  &__params-title,
  &__returns-title {
    color: var(--neon-color-text-tertiary);
    font-size: var(--neon-font-size-xs);
    margin-top: var(--neon-space-16);
    text-transform: uppercase;
  }
}
</style>
