import type { NeonNoteColor } from '@/model/feedback/note/NeonNoteColor';

export interface NeonNoteModel {
  title: string;
  description?: string;
  color: NeonNoteColor;
}
