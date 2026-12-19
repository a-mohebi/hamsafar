import type { ComponentType } from 'react'
import {
  ArrowLeft,
  ArrowUp,
  BellRing,
  CalendarRange,
  Check,
  ChevronDown,
  Compass,
  Flag,
  Info,
  MapPin,
  Menu,
  Plus,
  Route,
  Search,
  Sparkles,
  Star,
  Store,
  Ticket,
  UserRound,
  UsersRound,
  X,
} from 'lucide-react'

export type IconProps = { className?: string }

// همه آیکون‌ها از Lucide می‌آیند تا ضخامت خط و اندازه‌ها در کل صفحه یکدست باشد.
function createIcon(Component: ComponentType<{ className?: string; strokeWidth?: number; 'aria-hidden'?: boolean }>) {
  return function Icon({ className }: IconProps) {
    return <Component className={className} strokeWidth={1.8} aria-hidden />
  }
}

export const MapPinIcon = createIcon(MapPin)
export const TicketIcon = createIcon(Ticket)
export const CalendarIcon = createIcon(CalendarRange)
export const SparklesIcon = createIcon(Sparkles)
export const UsersIcon = createIcon(UsersRound)
export const StarIcon = createIcon(Star)
export const UserIcon = createIcon(UserRound)
export const FlagIcon = createIcon(Flag)
export const StoreIcon = createIcon(Store)
export const SearchIcon = createIcon(Search)
export const CheckIcon = createIcon(Check)
export const ChevronIcon = createIcon(ChevronDown)
export const MenuIcon = createIcon(Menu)
export const CloseIcon = createIcon(X)
export const PlusIcon = createIcon(Plus)
export const CompassIcon = createIcon(Compass)
export const InfoIcon = createIcon(Info)
export const ArrowLeftIcon = createIcon(ArrowLeft)
export const ArrowUpIcon = createIcon(ArrowUp)
export const BellIcon = createIcon(BellRing)
export const RouteIcon = createIcon(Route)

// نشان برند: کره زمین با مسیر طلایی؛ تا تحویل لوگوی نهایی به‌عنوان نشان موقت استفاده می‌شود.
export function LogoMarkIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="16" cy="16" r="10.5" stroke="currentColor" strokeWidth="1.7" opacity="0.9" />
      <path
        d="M16 5.5c3.4 3.1 3.4 17.9 0 21M16 5.5c-3.4 3.1-3.4 17.9 0 21M5.6 16h20.8"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.55"
      />
      <path d="M21.6 10.4l-2.5 7.2-7.1 2.6 2.5-7.2z" fill="#F5B82E" />
    </svg>
  )
}

export const icons = {
  mapPin: MapPinIcon,
  ticket: TicketIcon,
  calendar: CalendarIcon,
  sparkles: SparklesIcon,
  users: UsersIcon,
  star: StarIcon,
  user: UserIcon,
  flag: FlagIcon,
  store: StoreIcon,
  search: SearchIcon,
  check: CheckIcon,
  chevron: ChevronIcon,
  menu: MenuIcon,
  close: CloseIcon,
  plus: PlusIcon,
  compass: CompassIcon,
  info: InfoIcon,
  arrowLeft: ArrowLeftIcon,
  arrowUp: ArrowUpIcon,
  bell: BellIcon,
  route: RouteIcon,
}

export type IconName = keyof typeof icons
