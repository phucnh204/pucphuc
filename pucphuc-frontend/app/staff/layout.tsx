import MainLayout from "@/components/layout-quan-ly/MainLayout";


export default function StaffLayout({ children }: { children: React.ReactNode }) {
  return <MainLayout role="staff">{children}</MainLayout>;
}
