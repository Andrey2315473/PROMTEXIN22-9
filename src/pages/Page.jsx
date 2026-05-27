import RequestForm from '../components/RequestForm'

export default function Page({title,text}){
  return(
    <section className="max-w-6xl mx-auto px-6 py-20">
      <div className="bg-white rounded-3xl shadow-xl p-10">
        <h1 className="text-5xl font-bold mb-8">{title}</h1>

        <p className="text-xl leading-9 text-slate-700">
          {text}
        </p>

        <RequestForm />
      </div>
    </section>
  )
}