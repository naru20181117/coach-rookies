import BrandMark from '@/components/BrandMark'

export default function Footer() {
  return (
    <footer className="bg-gray-100 py-8 text-gray-800">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-4">
          <BrandMark />
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} コーチルーキーズ. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
