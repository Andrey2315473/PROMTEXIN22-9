import { Factory, Menu } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useState } from 'react'

const company = [
  {name:'О нас', path:'/about'},
  {name:'Миссия компании', path:'/mission'},
  {name:'Реализованные проекты', path:'/projects'},
  {name:'Новости', path:'/news'},
  {name:'Вакансии', path:'/jobs'},
  {name:'Реквизиты компании', path:'/details'},
  {name:'Награды и благодарности', path:'/awards'},
]

const service = [
  {name:'Гарантийное и постгарантийное обслуживание', path:'/service-support'},
  {name:'Ремонт оборудования', path:'/repair'},
  {name:'Консультационные услуги', path:'/consulting'},
  {name:'Диагностика оборудования', path:'/diagnostic'},
  {name:'Инструмент и оснастка', path:'/tools'},
  {name:'Запасные части', path:'/parts'},
]

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="bg-slate-950 text-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        <Link to="/" className="flex items-center gap-2 text-2xl font-bold">
          <Factory />
          ПромТех Инжиниринг
        </Link>

        <button className="md:hidden" onClick={() => setOpen(!open)}>
          <Menu />
        </button>

        <nav className={`${open ? 'flex' : 'hidden'} md:flex flex-col md:flex-row gap-6 absolute md:static top-16 left-0 w-full md:w-auto bg-slate-950 md:bg-transparent p-6 md:p-0`}>
          <Link to="/">Главная</Link>

          <div className="group relative">
            <button>О компании</button>
            <div className="hidden group-hover:block absolute bg-white text-black rounded-2xl shadow-2xl p-5 w-80">
              {company.map((item)=>(
                <Link key={item.path} to={item.path} className="block py-2 hover:text-blue-600">
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="group relative">
            <button>Сервис</button>
            <div className="hidden group-hover:block absolute bg-white text-black rounded-2xl shadow-2xl p-5 w-96">
              {service.map((item)=>(
                <Link key={item.path} to={item.path} className="block py-2 hover:text-blue-600">
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          <Link to="/contacts">Контакты</Link>
        </nav>
      </div>
    </header>
  )
}