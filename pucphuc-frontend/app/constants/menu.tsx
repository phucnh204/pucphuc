import { ReactNode } from "react";
import { 
  User, 
  Users, 
  BarChart2, 
  Calendar, 
  Coffee, 
  Columns2, 
  Grid2x2Plus, 
  Laptop, 
  HatGlasses, 
  Facebook,
  BanIcon
} from "lucide-react"; 

export interface MenuItem {
  name: string;
  href: string;
  icon?: ReactNode;
}

//  admin và staff
export const commonMenu: MenuItem[] = [
  
  { name: "Quản lý sản phẩm", href: "/pages/product", icon: <Laptop  size={20} /> },
  // { name: "Thông tin cá nhân", href: "/pages/profile", icon: <User size={20} /> },
  // { name: "Chăm sóc khách hàng", href: "/pages/customer", icon: <HatGlasses  size={20} /> },
  // { name: "Bài viết Facebook", href: "/pages/facebook", icon: <Facebook  size={20} /> },
  // { name: "Quản lý banner", href: "/pages/banner", icon: <BanIcon  size={20} /> },
  { name: "Quản lý danh mục", href: "/pages/category", icon: <Grid2x2Plus size={20} /> },
];

// Menu  admin
export const adminMenu: MenuItem[] = [
  { name: "Nhân viên", href: "/admin/users", icon: <Users size={20} /> },
  // { name: "Thống kê", href: "/dashboard", icon: <BarChart2 size={20} /> },
];

// Menu riêng staff
export const staffMenu: MenuItem[] = [
  // { name: "Lịch làm việc", href: "/schedule", icon: <Calendar size={20} /> },
];
