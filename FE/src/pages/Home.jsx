import Button from "../components/Button";
import { Logo } from "../components/Logo";
import { useNavigate } from "react-router-dom";

export function Home() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-[#F9FBFC] flex flex-col items-center justify-center px-6 relative overflow-hidden">
            
            {/* Soft Background Decorative Blobs */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-100 rounded-full blur-[120px] opacity-50" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-100 rounded-full blur-[120px] opacity-50" />

            {/* Content Container */}
            <div className="max-w-3xl w-full text-center z-10">
                
                {/* Logo Section */}
                <div className="flex justify-center mb-8 transform hover:scale-105 transition-transform duration-300">
                    <div className="p-4 bg-white rounded-2xl shadow-sm border border-gray-100">
                         <Logo />
                    </div>
                </div>

                {/* Hero Title */}
                <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight mb-6">
                    Welcome to{" "}
                    <span className="block mt-2 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                        Your Second Brain
                    </span>
                </h1>

                {/* Subtitle / Tagline */}
                <h4 className="text-xl md:text-2xl font-medium text-gray-600 mb-8 italic">
                    "Learn, Share, and Grow Together"
                </h4>

                {/* Description */}
                <p className="text-lg text-gray-500 leading-relaxed mb-10 max-w-xl mx-auto">
                    Stop losing great ideas. Join our community to organize your thoughts, 
                    share knowledge, and build your personal learning journey with <span className="text-blue-600 font-semibold">Brainly</span>.
                </p>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <div className="w-full sm:w-auto transform hover:-translate-y-1 transition-transform">
                        <Button
                            variant="primary"
                            text="Get Started for Free"
                            onClick={() => navigate("/signup")}
                            fullwidth={true}
                        />
                    </div>
                    
                    <div className="w-full sm:w-auto transform hover:-translate-y-1 transition-transform">
                        <Button
                            variant="secondary"
                            text="Sign In to Brain"
                            onClick={() => navigate("/signin")}
                            fullwidth={true}
                        />
                    </div>
                </div>

                {/* Social Proof / Tiny Footer */}
                <div className="mt-20 pt-8 border-t border-gray-100">
                    <p className="text-sm text-gray-400 font-medium uppercase tracking-widest">
                        Trusted by 10,000+ Lifelong Learners
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Home;  





// import  Button  from "../components/Button";
// import { Logo } from "../components/Logo";
// import { useNavigate } from "react-router-dom";

// export function Home() {
//     const navigate = useNavigate();


//     return (
//         <div className="min-h-screen bg-gradient-to-br from-brainly-50 via-white to-brainly-100 flex flex-col items-center justify-center px-4">
    
//                         <Logo/>
                
//                     Welcome to{" "}
//                     <span className="bg-gradient-to-r from-brainly-600 to-brainly-800 bg-clip-text text-transparent">
//                         Your Second Brain 
//                     </span>
            

//                 {/* Subtitle */}
            
//                   <h4> Learn, Share, and Grow Together </h4>  
        

//                 {/* Description */}

//                <p>
//                     Join our community of learners and educators. Share knowledge, discover new content, 
//                     and build your personal learning journey with Brainly.
//             </p>

//                 {/* Action buttons */}
            
//                         <Button
//                             variant="primary"
//                             text="Sign Up"
//                             onClick={() => navigate("/signup")}
//                             fullwidth={false}
//                         />

//                         <Button
//                             variant="secondary"
//                             text="Sign In"
//                             onClick={() => navigate("/signin")}
//                             fullwidth={false}
//                         />

//     </div>

//     )}

// export default Home