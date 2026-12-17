// shim for typedoc - they do have types but they are too complex for the compiler to use type inference so just
// defining what is required here as an alternative.
declare module 'typedoc' {
  export interface DeclarationReflection {
    name: string;
    children?: DeclarationReflection[];
    comment?: Comment;
    flags: ReflectionFlags;
    groups: Group[];
    type?: SomeType;
    signatures?: SignatureReflection[];
    defaultValue?: any;
    parameters?: DeclarationReflection[];
    variant?: string;
  }

  export interface Group {
    title: string;
  }

  export interface Comment {
    summary: CommentDisplayPart[];
    blockTags: BlockTag[];
  }

  export interface BlockTag {
    tag: string;
    content: any;
  }

  export interface CommentDisplayPart {
    text: string;
  }

  export interface ReflectionFlags {
    isStatic: boolean;
    isReadonly: boolean;
    isPublic: boolean;
    isOptional: boolean;
  }

  export interface SomeType {
    type: string;
    declaration: DeclarationReflection;
    name: string;
    types: SomeType[];
    typeArguments: SomeType[];
    value: any;
    elementType?: SomeType;
  }
}
