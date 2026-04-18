import {
  FaTwitter,
  FaFacebook,
  FaInstagram,
  FaYoutube,
  FaPinterest,
} from "react-icons/fa";
function Footer() {
  return (
    <>
      <footer className="mt-5  bg-gray-300">
        <div className="grid grid-cols-2 gap-8 px-6 py-12 mx-auto max-w-7xl md:grid-cols-4">
          <div>
            <h3 className="mb-4 text-lg font-bold">TOP CATEGORIES</h3>
            <ul className="space-y-2 text-sm text-gray-800">
              <li className="cursor-pointer hover:underline">T-Shirts</li>
              <li className="cursor-pointer hover:underline">Jeans</li>
              <li className="cursor-pointer hover:underline">Kurti</li>
              <li className="cursor-pointer hover:underline">Kurta Set</li>
              <li className="cursor-pointer hover:underline">Shirts</li>
              <li className="cursor-pointer hover:underline">Night Suit</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-bold">COMPANY</h3>
            <ul className="space-y-2 text-sm text-gray-800">
              <li className="cursor-pointer hover:underline">About ShopZon</li>
              <li className="cursor-pointer hover:underline">Contact</li>
              <li className="cursor-pointer hover:underline">Career</li>
              <li className="cursor-pointer hover:underline">Blog</li>
              <li className="cursor-pointer hover:underline">Sitemap</li>
              <li className="cursor-pointer hover:underline">
                Store Locations
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-bold">HELP CENTER</h3>
            <ul className="space-y-2 text-sm text-gray-800">
              <li className="cursor-pointer hover:underline">
                Customer Service
              </li>
              <li className="cursor-pointer hover:underline">
                Terms & Conditions
              </li>
              <li className="cursor-pointer hover:underline">Trach Order</li>
              <li className="cursor-pointer hover:underline">FAQs</li>
              <li className="cursor-pointer hover:underline">My Account</li>
              <li className="cursor-pointer hover:underline">
                Product Support
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-bold">PARTNER</h3>
            <ul className="space-y-2 text-sm text-gray-800">
              <li className="cursor-pointer hover:underline">Become Seller</li>
              <li className="cursor-pointer hover:underline">Affiliate</li>
              <li className="cursor-pointer hover:underline">Advertise</li>
              <li className="cursor-pointer hover:underline">Partnership</li>
            </ul>
          </div>
        </div>

        <div className="px-6 py-10 text-xs text-center text-gray-800 bg-gray-400">
          <div className="flex flex-wrap justify-center gap-4 mb-4  text-2xl">
            <FaTwitter className="text-gray-800 cursor-pointer" />
            <FaFacebook className="text-gray-800 cursor-pointer" />
            <FaInstagram className="text-gray-800 cursor-pointer" />
            <FaYoutube className="text-gray-800 cursor-pointer" />
            <FaPinterest className="text-gray-800 cursor-pointer" />
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-4">
            <span className="cursor-pointer hover:underline">
              Conditions of Use
            </span>
            <span className="cursor-pointer hover:underline">
              Privacy Notice
            </span>
            <span className="cursor-pointer hover:underline">
              Interest-Based Ads
            </span>
          </div>

          <p>© 123 456 7890, shopzon.com, Inc. or its affiliates</p>
        </div>
      </footer>
    </>
  );
}
export default Footer;
