declare module "virtual:event-albums" {
  const albums: import("./events").Album[];
  export default albums;
}

declare module "virtual:ciks-documents" {
  const documents: {
    title: string;
    category: string;
    filename: string;
    description?: string;
    published?: string;
    url: string;
  }[];
  export default documents;
}
