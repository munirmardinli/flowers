import BusinessCenterRoundedIcon from "@mui/icons-material/BusinessCenterRounded";
import CakeRoundedIcon from "@mui/icons-material/CakeRounded";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import HotelRoundedIcon from "@mui/icons-material/HotelRounded";
import LightRoundedIcon from "@mui/icons-material/LightRounded";
import LocalFloristRoundedIcon from "@mui/icons-material/LocalFloristRounded";
import SpaRoundedIcon from "@mui/icons-material/SpaRounded";
import WeekendRoundedIcon from "@mui/icons-material/WeekendRounded";
import type { ServiceId } from "@/modular/types";

export const serviceIcons: Record<ServiceId, typeof FavoriteRoundedIcon> = {
  wedding: FavoriteRoundedIcon,
  corporate: BusinessCenterRoundedIcon,
  hotel: HotelRoundedIcon,
  funeral: SpaRoundedIcon,
  birthday: CakeRoundedIcon,
  everyday: LocalFloristRoundedIcon,
  chandelier: LightRoundedIcon,
  decor: WeekendRoundedIcon,
};
