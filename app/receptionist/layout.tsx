import Navbar from "@/components/Navbar";

export default function ReceptionistLayout({ children }: { children: React.ReactNode }) {
     const navigation = [
  {
    name: 'Manage Queue',
    href: '/receptionist',
    current: true,
  },

  {
    name: 'TV Display',
    href: '/receptionist/tv_view',
    current: false,
  }
]
    return (
        <div className="min-h-screen bg-gray-900 text-white">
            <Navbar navigation={navigation} />
            {children}
        </div>
    );
}