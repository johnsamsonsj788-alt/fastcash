import Image from "next/image";

export default function Home() {
  return (
    <main>
      <div className="bg-[url(/bgimg.jpg)] h-screen  bg-right bg-no-repeat bg-blue-600">
      <p className="text-4xl font-bold text-lift text-white pb-50">Helping You Get Loan Easily</p>
      </div>
      <div className="bg-blue-600 flex gap-5 border-red-200">
        <div className="mt-5 w-[300px] h-[300px] rounded-lg shadow-md py-5 px-3">
         <Image
         src="/loanimg1.webp"
         alt="loanimg1"
         width={300}
         height={300}
         />
         <p className="text-center font-bold hover:text-blue-400 cursor-pointer">We help you start up business </p>
        </div>
        <div className="mt-5 w-[300px] h-[300px] rounded-lg shadow-md py-5 px-3 ">
         <Image
         src="/loanimg2.webp"
         alt="loanimg2"
         width={300}
         height={300}
         />
         <p className="text-center hover:text-blue-400 cursor-pointer font-bold">Investment</p>
       </div>
       <div className="mt-5 w-[300px] h-[300px] rounded-lg shadow-md py-5 px-3">
         <Image
         src="/loanimg3.webp"
         alt="loanimg3"
         width={300}
         height={300}
         />
         <p className="text-center hover:text-blue-400 cursor-pointer font-bold">Hospitl bills </p>
      </div>
      <div className="mt-5 w-[300px] h-[300px] rounded-lg shadow-md py-5 px-3">
         <Image
         src="/loanimg4.webp"
         alt="loanimg4"
         width={300}
         height={300}
         />
         <p className="text-center hover:text-blue-400 cursor-pointer font-bold">Fast and reliable</p>
      </div>
     </div>
   <div className="bg-zing-400 h-200 w-full">
       <p className="text-center text-4xl pt-5">Loans & <span className="font-bold">Investments</span></p>
         <div className="flex gap-5">
          <div className="bg-white h-[200px] w-[300px] rounded-md shadow-lg mt-20 ml-25">
           <h1 className="font-bold text-center text-3xl">LOANS</h1>
             <p className="text-center">We provide a free loan search that helps you identify the best loans and interest rates available in your chosen category.</p>
        <button className="text-white bg-blue-500 w-40 rounded-md p-1 ml-15 mt-5 hover:bg-black cursor-pointer">GET RATES</button>
       </div>
        <div className="bg-white h-[200px] w-[300px] rounded-md shadow-lg mt-20 ml-25">
           <h1 className="font-bold text-center text-3xl">GUIDE</h1>
             <p className="text-center">From financial calculators to educational articles, we’re here to help you better understand what lending is all about.</p>
               <button className="text-white bg-blue-500 w-40 rounded-md p-1 ml-15 mt-5 hover:bg-black cursor-pointer">LEARN NOW</button>
       </div>
          
            <div className="bg-white h-[200px] w-[300px] rounded-md shadow-lg mt-20 ml-25">
                <h1 className="font-bold text-center text-3xl">INVESTMENTS</h1>
                  <p className="text-center">We provide the interest rates of fixed deposits and yields on investments, so you can make a more informed decision.</p>
                 <button className="text-white bg-blue-500 w-40 rounded-md p-1 ml-15 mt-5 hover:bg-black cursor-pointer">GET RATES</button>
            </div>
         </div>  
         <div className="text-center font-bold text-6xl mt-30">WE OFFER THE BEST LOAN PARKAGE WITH ZERO PERCENT INTEREST FOR STUDENT IN HIGHER INSTITUTON AND COLLEGES</div> 
    </div>
    </main>
  );
}