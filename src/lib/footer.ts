import footerJson from "@/data/footer.json";
import type { FooterConfig, FooterSocialItem, SocialKey } from "@/modular/types";

const socialKeys: SocialKey[] = ["facebook", "instagram"];

export const footerConfig = footerJson as FooterConfig;

export function getVisibleSocialLinks(): FooterSocialItem[] {
  return footerConfig.social.filter(
    (item) => socialKeys.includes(item.key) && item.visible && item.url.trim().length > 0,
  );
}
