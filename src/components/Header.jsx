import { useState } from "react"



const Header = () => {
  const [catalog, setCatalog] = useState(false)
  return (
    <div>

      <div className="flex justify-around mt-5 items-center h-[80px]  shadow-[0_4px_6px_-4px_rgba(0,0,0,0.2)] ">
        <img src="/img/logo.png" alt=""className=" w-[120px]   " />

  
        <nav className="flex justify-between gap-10 text-[16px] divide-x divide-gray-400 h-6  ">
 {        
catalog &&(
  
<div className="absolute mt-14 w-62 bg-gray-100 shadow-lg p-6 space-y-4 rounded-2xl"> 
   <div className=" hover:text-yellow-600 cursor-pointer">Ламинатные тубы</div>
  <div className=" hover:text-yellow-600 cursor-pointer">Экструзионные тубы</div>
  <div className=" hover:text-yellow-600 cursor-pointer">Другая упаковка</div></div>

)
  }

        <button onClick={()=> setCatalog(!catalog)} className="hover:text-yellow-600 px-2 cursor-pointer">Продукция </button>
        <a href="" className="hover:text-yellow-600 px-2">Сертификаты</a>
        <a href="" className="hover:text-yellow-600 px-2">команда</a>
        <a href="" className="hover:text-yellow-600 px-2">О нас</a>
        <a href="" className="hover:text-yellow-600 px-2">Новости</a>
        <a href="" className="hover:text-yellow-600 px-2">Вакансии</a>
        <a href="" className="hover:text-yellow-600 px-2">Контакты</a>

        </nav>
        <button className="text-gray-500 text-10 cursor-pointer pr-25 " ><span className="text-yellow-500">RU</span> | ENG </button>
        </div>
     
    </div>
  )
}

export default Header
