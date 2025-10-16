
export default function Footer() {
    return (
        <footer className="bg-[#0b0b10] text-gray-300 py-10 px-6 md:px-20 p-4 mt-20">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 border-b border-gray-700 pb-8">
                <div>
                    <h3 className="text-white font-semibold mb-4">Company</h3>
                    <ul className="space-y-2">
                        <li>
                            <a href="#" className="hover:text-white">About Us</a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-white">Careers</a>
                        </li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-white font-semibold mb-4">View Website in</h3>
                    <div className="flex items-center space-x-2">
                        <span className="text-blue-400 text-lg">✓</span>
                        <span>English</span>
                    </div>
                </div>

                <div>
                    <h3 className="text-white font-semibold mb-4">Need Help?</h3>
                    <ul className="space-y-2">
                        <li>
                            <a href="#" className="hover:text-white">Visit Help Center</a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-white">Share Feedback</a>
                        </li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-white font-semibold mb-4">Connect with Us</h3>
                    <div className="flex space-x-5 mb-4">
                        <a href="#" className="hover:text-white">
                            <i className="fa-brands fa-facebook-f"></i>       
                                 </a>
                        <a href="#" className="hover:text-white">
                            <i className="fa-brands fa-x-twitter"></i>
                        </a>
                    </div>

                    <div className="flex space-x-3">
                        <img
                            src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                            alt="Google Play"
                            className="h-10"
                        />
                        <img
                            src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                            alt="App Store"
                            className="h-10"
                        />
                    </div>
                </div>
            </div>

            <div className="mt-6 text-sm text-gray-400 flex flex-col md:flex-row justify-between items-center">
                <p>© 2025 STAR. All Rights Reserved.</p>
                <div className="flex space-x-4 mt-2 md:mt-0">
                    <a href="#" className="hover:text-white">Terms Of Use</a>
                    <a href="#" className="hover:text-white">Privacy Policy</a>
                    <a href="#" className="hover:text-white">FAQ</a>
                </div>
            </div>
        </footer>
        
    );
}
