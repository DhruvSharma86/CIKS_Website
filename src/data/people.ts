export type Profile = {
  name: string;
  portrait?: string;
  designation?: string;
  department?: string;
  program?: string;
  bio?: string;
  link?: string;
};
export const director: Profile & { message?: string } = {
  name: "Name pending",
  designation: "Director, CIKS",
  bio: "Biography pending approval.",
};
export const staff: Profile[] = [];
export const founders: Profile[] = Array.from({ length: 12 }, (_, i) => ({
  name: "Founding Member " + String(i + 1).padStart(2, "0"),
}));
