import MainLayout from "@/components/layout-quan-ly/MainLayout";


export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <MainLayout role="admin">{children}</MainLayout>;
}
