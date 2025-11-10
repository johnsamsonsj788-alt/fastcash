import Image from "next/image";

export default function MyProfile () {
    return (
        <main className="min-h-screen flex justify-center py-5 md:py-6 md:-12 lg:py-8 lg:px-16">
            <div className="w-full md:w-[380px] rounded-md shadow-md ">
                <div>
                    <h1 className="text-center text-xl font-semibold text-gray-800 mb-8">customer profile</h1>
                    <div className="mt-2 flex justify-center gap-8 border-b border-gray-300">
                        <Image
                        width={80}
                        height={80}
                        src="/bg.webp"
                        alt="profile-image"
                        className="w-20 h-20 rounded-full"
                        />
                        <div>
                            <p className="text-sm text-gray-800">Emmanuel Augustine</p>
                            <p className="text-xs text-gray-600">emmnuel@gmail.com</p>
                            <p className="text-center text-xs text-indigo-400">Tier</p>
                        </div>
                    </div>
                      <div>
                           <p className="text-center text-lg ">Other informations</p>
                           <div className="text-center text-lg flex justify-between mb-3 ">
                             <p className="text-gray-800">BVN</p>
                             <p className="text-gray-400">427667287484</p>
                           </div>
                           <div className="flex justify-between mb-3">
                               <p className="text-gray-800">NIN</p>
                               <p className="text-gray-400">36874678572</p>
                           </div>
                           <div className="flex justify-between mb-3">
                               <p className="text-gray-800">Gender</p>
                               <p className="text-gray-400">Male</p>
                           </div>
                           <div className="flex justify-between mb-3">
                               <p className="text-gray-800">Date of Birth</p>
                               <p className="text-gray-400">24/4/2000</p>
                           </div>
                           <div className="flex justify-between mb-3">
                               <p className="text-gray-800">Phone Number</p>
                               <p className="text-gray-400">0803678860</p>
                           </div>
                           <div className="flex justify-between mb-3">
                               <p className="text-gray-800">Address</p>
                               <p className="text-gray-400">BLK F, NIA Quarters Maiatama</p>
                           </div>
                      </div>
                </div>
            </div>

        </main>
    )
}