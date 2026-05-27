import RequestForm from '../components/RequestForm'

export default function Contacts(){
  return(
    <section className="max-w-6xl mx-auto px-6 py-20">
      <div className="bg-white rounded-3xl shadow-xl p-10">
        <h1 className="text-5xl font-bold mb-8">Контакты</h1>

        <div className="space-y-5 text-xl text-slate-700">
          <p>Телефон: +7 (800) 555-00-00</p>
          <p>Email: info@promtech.ru</p>
          <p>Адрес: Москва, Промышленный проспект, 10</p>
        </div>

        <RequestForm />
      </div>
    </section>
  )
}