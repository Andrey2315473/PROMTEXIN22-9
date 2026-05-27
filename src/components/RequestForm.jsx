export default function RequestForm() {
  return (
    <div className="bg-slate-100 rounded-3xl p-8 mt-10">
      <h3 className="text-2xl font-bold mb-4">Оставить заявку</h3>
      <div className="grid md:grid-cols-3 gap-4">
        <input className="border p-4 rounded-xl" placeholder="Ваше имя" />
        <input className="border p-4 rounded-xl" placeholder="Телефон" />
        <button className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-6">
          Отправить заявку
        </button>
      </div>
    </div>
  )
}