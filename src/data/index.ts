export interface SiteSettings {
  name: string;
  description: string;
}

export interface SiteSource {
  getSettings(): Promise<SiteSettings>;
}

export const site: SiteSource = {
  async getSettings() {
    return {
      name: "АнтикварЪ",
      description: "Антикварный салон и кофейня в Омске",
    };
  },
};
