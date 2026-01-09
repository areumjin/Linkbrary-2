import Navbar from '@/components/common/Navbar';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-black mb-8">
          Privacy Policy
        </h1>
        <div className="prose max-w-none">
          <p className="text-gray-500 mb-4">
            개인정보 보호 정책 내용이 여기에 표시됩니다.
          </p>
        </div>
      </main>
    </div>
  );
}

