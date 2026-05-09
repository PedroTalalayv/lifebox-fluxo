export default function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="container-x flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center">
          <img src="/Principal 2.png" alt="Lifebox" className="h-10" />
        </div>

        <p className="text-xs text-ash">
          Manual operacional interno · {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  )
}
