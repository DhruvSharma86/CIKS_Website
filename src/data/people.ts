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
export const founders: Profile[] = [
  { name: "Founding Member 01", designation: "", portrait: "" },
  { name: "Founding Member 02", designation: "", portrait: "" },
  { name: "Founding Member 03", designation: "", portrait: "" },
  { name: "Founding Member 04", designation: "", portrait: "" },
  { name: "Founding Member 05", designation: "", portrait: "" },
  { name: "Founding Member 06", designation: "", portrait: "" },
  { name: "Founding Member 07", designation: "", portrait: "" },
  { name: "Founding Member 08", designation: "", portrait: "" },
  { name: "Founding Member 09", designation: "", portrait: "" },
  { name: "Founding Member 10", designation: "", portrait: "" },
  { name: "Founding Member 11", designation: "", portrait: "" },
  { name: "Founding Member 12", designation: "", portrait: "" },
];
