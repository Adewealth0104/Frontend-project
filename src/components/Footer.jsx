import { Facebook, Instagram, Twitter } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-[#f5f9fc]">
      <div className="max-w-7xl mx-auto px-6 py-16">
        
       
       
        <div className="grid md:grid-cols-4 gap-12">
          
          
          
          <div className="flex flex-col gap-4">
            <h3 className="font-semibold text-lg">🏠 Sharelter</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              Sharelter is more than just a platform; it's a supportive
              community of seekers and listers working together to find
              their perfect match in the world of shared living.
            </p>

            <div className="mt-4">
              <p className="text-sm font-medium mb-2">GET THE APP</p>
              <div className="flex gap-3">
                <img
                  src="/images/google-play.png"
                  alt="Google Play"
                  className="h-10 cursor-pointer"
                />
                <img
                  src="/images/app-store.png"
                  alt="App Store"
                  className="h-10 cursor-pointer"
                />
              </div>
            </div>
          </div>

          
          <div className="flex flex-col gap-3">
            <h4 className="font-medium">Company</h4>
            <a className="footer-link">About us</a>
            <a className="footer-link">How it works</a>
            <a className="footer-link">Info</a>
          </div>

          
          <div className="flex flex-col gap-3">
            <h4 className="font-medium">Legal</h4>
            <a className="footer-link">Privacy policy</a>
            <a className="footer-link">Terms & Conditions</a>
            <a className="footer-link">FAQ</a>
          </div>

         
          <div className="flex flex-col gap-4">
            <h4 className="font-medium">Connect with us on:</h4>
            <div className="flex gap-4">
              <Facebook className="cursor-pointer hover:text-blue-600" />
              <Instagram className="cursor-pointer hover:text-pink-500" />
              <Twitter className="cursor-pointer hover:text-sky-500" />
            </div>
          </div>
        </div>

        
        <div className="border-t mt-12 pt-6 text-right text-sm text-gray-500">
          Sharelter © 2023. All Rights Reserved
        </div>
      </div>
    </footer>
  )
}

export default Footer
