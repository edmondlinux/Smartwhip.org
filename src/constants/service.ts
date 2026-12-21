// icons
// Swapped off the agency template's PNG icon set (a phone icon for the canister,
// an "AI" chip for Telegram, a Pantone swatch for trade orders) onto local SVGs
// that match the copy and inherit the theme colour.
import CanisterIcon from '@/assets/icons/smartwhip--canister.svg'
import CaseIcon from '@/assets/icons/smartwhip--case.svg'
import LocationIcon from '@/assets/icons/tdesign--location.svg'
import ChatIcon from '@/assets/icons/ci--chat-conversation.svg'
import SendIcon from '@/assets/icons/picon--send.svg'
import WorkIcon from '@/assets/icons/material-symbols--work-outline.svg'
import ShieldIcon from '@/assets/icons/hugeicons--shield-01.svg'

export const services: IService[] = [
  {
    id: 1,
    title: 'SmartWhip 640g Canister',
    slug: 'canister',
    description:
      'Single SmartWhip 640g cream charger canister. £30 per unit. Order via WhatsApp or Telegram for delivery in under 30 minutes.',
    svgIcon: CanisterIcon,
  },
  {
    id: 2,
    title: 'SmartWhip Case (6 Units)',
    slug: 'case',
    description:
      'A full case of 6 SmartWhip 640g canisters for just £130. Perfect for professional use. Save more when you buy in bulk.',
    svgIcon: CaseIcon,
  },
  {
    id: 3,
    title: 'UK-Wide Fast Delivery',
    slug: 'delivery',
    description:
      'We deliver to almost every UK postcode in under 30 minutes. Simply search your town, city or postcode and order instantly.',
    svgIcon: LocationIcon,
  },
  {
    id: 4,
    title: 'WhatsApp Ordering',
    slug: 'whatsapp',
    description:
      'Order your SmartWhip canisters instantly via WhatsApp. We reply right away and get your order out the door fast.',
    svgIcon: ChatIcon,
  },
  {
    id: 5,
    title: 'Telegram Ordering',
    slug: 'telegram',
    description:
      "Prefer Telegram? No problem. Message us on Telegram to place your order and we'll confirm and dispatch immediately.",
    svgIcon: SendIcon,
  },
  {
    id: 6,
    title: 'Bulk & Trade Orders',
    slug: 'bulk',
    description:
      'Looking to order larger quantities? Contact us for wholesale pricing and trade account options tailored to your needs.',
    svgIcon: WorkIcon,
  },
  {
    // States the replacement policy that the Product structured data declares
    // via hasMerchantReturnPolicy -- Google expects it to be visible on the
    // page, not only in the JSON-LD.
    id: 7,
    title: 'Free Replacement Guarantee',
    slug: 'replacement',
    description:
      'If a cylinder arrives faulty, tell us within 14 days and we send a replacement free of charge. You keep the original — nothing to send back, no return postage.',
    svgIcon: ShieldIcon,
  },
]
