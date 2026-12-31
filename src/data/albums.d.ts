declare module "virtual:event-albums" {
  const albums: import("./events").Album[];
  export default albums;
}

declare module "virtual:ciks-documents" {
  const documents: ({
    id: string;
    size?: string;
    title: string;
    category: string;
    description?: string;
    published?: string;
    url: string;
  } & ({ type: "Link" } | { type: "PDF"; filename: string }))[];
  export default documents;
}
