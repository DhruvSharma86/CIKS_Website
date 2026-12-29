export type Student = {
  name: string;
  portrait?: string;
  designation?: string;
  bio?: string;
  objectPosition?: string;
};
export const studentVision = "Content pending.";
export const students: Student[] = Array.from({ length: 12 }, (_, i) => ({
  name: "Student representative " + String(i + 1).padStart(2, "0"),
}));
