import { Phone, Mail, MapPin } from 'lucide-react'

export default function Footer(){
  return(
    <footer className="bg-slate-950 text-white mt-20">
      <div className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-3 gap-10">
        <div>
          <h3 className="text-3xl font-bold mb-4">ПромТех Инжиниринг</h3>
          <p className="text-slate-300">
            Комплексные решения для промышленности и автоматизации.
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex gap-3"><Phone /> +7 (800) 555-00-00</div>
          <div className="flex gap-3"><Mail /> info@promtech.ru</div>
          <div className="flex gap-3"><MapPin /> Москва, Промышленный проспект, 10</div>
        </div>

        <div>
          <input className="w-full p-3 rounded-xl text-black mb-3" placeholder="Ваш телефон" />
          <button className="w-full bg-blue-600 hover:bg-blue-700 rounded-xl py-3">
            Получить консультацию
          </button>
        </div>
      </div>
    </footer>
  )
}