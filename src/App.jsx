import Header from "./components/Header"


const App = () => {
  return (
    <div>
      
<Header/>
<div className="bg-[url('/img/bannerPage.jpg')] h-150 bg-cover bg-center ">

<div className="flex pt-30 justify-between pr-25 ">
  <div className=" pl-30  leading-5 mt-10">
  <h3 className="font-medium text-[17px] leading-15 ">LEANGROUP - тубы и этикетки</h3>
  <h1 className="font-semibold text-[38px] leading-10">Ламинатные тубы</h1>
  <p className="mt-[15px]">Используются для производства зубных паст. Широко применяются в <br />сегменте косметики, пищевой индустрии, парафармацевтике, бытовой <br />химии и DIY (Do-it-Yourself).</p>
<button className="h-[40px] items-center w-[102px] bg-amber-600 text-white rounded-[4px] mt-10 cursor-pointer">Каталог</button>
<img src="/img/controls.png" alt="" className="mt-33 cursor-pointer" />
</div>

<div className="mt-25 cursor-pointer ">
<img src="/img/vk.png" alt=""className="mt-5" />
<br />
<img src="/img/fb.png" alt="" />
<br />
<img src="/img/Vector (1).png " alt="" />
</div>
</div>

  
</div>


    </div>
  )
}

export default App
