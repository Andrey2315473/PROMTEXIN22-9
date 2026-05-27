import { ArrowRight, Factory, Cog, Wrench, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'

const cards=[
  {
    icon:Factory,
    title:'Промышленный инжиниринг',
    text:'Разрабатываем комплексные решения для современных производств.'
  },
  {
    icon:Cog,
    title:'Автоматизация',
    text:'Повышаем эффективность предприятий и сокращаем производственные издержки.'
  },
  {
    icon:Wrench,
    title:'Сервис 24/7',
    text:'Оперативное техническое обслуживание и поддержка оборудования.'
  },
  {
    icon:ShieldCheck,
    title:'Надёжность',
    text:'Только проверенные технологии и оборудование мирового уровня.'
  }
]

export default function Home(){
  return(
    <div>
      <section className="bg-gradient-to-r from-slate-950 to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-28 grid md:grid-cols-2 gap-14 items-center">
          <div>
            <h1 className="text-6xl font-bold leading-tight mb-6">
              Инженерные решения для современной промышленности
            </h1>

            <p className="text-xl text-slate-300 leading-8 mb-8">
              Поставка оборудования, автоматизация производств,
              сервисное обслуживание и реализация сложных инженерных проектов.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link to="/contacts" className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-2xl flex gap-2 items-center">
                Оставить заявку
                <ArrowRight size={18} />
              </Link>

              <Link to="/projects" className="border border-white px-8 py-4 rounded-2xl">
                Наши проекты
              </Link>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur rounded-3xl p-10">
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h3 className="text-5xl font-bold">15+</h3>
                <p>лет опыта</p>
              </div>
              <div>
                <h3 className="text-5xl font-bold">250+</h3>
                <p>проектов</p>
              </div>
              <div>
                <h3 className="text-5xl font-bold">24/7</h3>
                <p>поддержка</p>
              </div>
              <div>
                <h3 className="text-5xl font-bold">100%</h3>
                <p>контроль качества</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <h2 className="text-5xl font-bold mb-6">
            Почему предприятия выбирают нас
          </h2>

          <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-8">
            Мы объединяем современные технологии, инженерную экспертизу
            и высокий уровень сервиса для решения задач любой сложности.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {cards.map((card)=>(
            <div key={card.title} className="bg-white rounded-3xl shadow-xl p-8">
              <card.icon size={42} className="mb-6" />
              <h3 className="text-2xl font-bold mb-4">{card.title}</h3>
              <p className="text-slate-600 leading-7">{card.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}