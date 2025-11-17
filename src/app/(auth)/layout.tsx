//src/app/layout.tsxからコピペ
export default function AuthLayout({ 
  children, 
}: Readonly<{ 
  children: React.ReactNode; 
}>) { 
  return ( 
    <div className="min-h-screen flex items-center justify-center p-4"> 
      {/* この中にログインフォーム等を表示させる */}
      {children} 
    </div> 
  ); 
} 