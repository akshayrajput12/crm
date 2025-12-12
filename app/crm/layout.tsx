import Sidebar from "../../components/Sidebar";

export default function CRMLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="flex min-h-screen bg-slate-50">
            <Sidebar />
            <div className="flex-1 flex flex-col min-w-0">
                {/* We can have a top header here specifically for CRM if needed, or just content */}
                {children}
            </div>
        </div>
    );
}
