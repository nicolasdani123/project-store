interface stratgyImplemention{
   pagar(val:number):void
}

class Pix implements stratgyImplemention{
  pagar(val:number): void {
    console.log(`Pagado ${val} via pix`)
    return
  }
}

class Boleto implements stratgyImplemention{
   
  pagar(val: number): void {
    console.log(`Pagado ${val} via Boleto`)
  }
}

class pagamento {

  constructor(private readonly stratgy:stratgyImplemention) {}

  init(val:number):void{
   
    this.stratgy.pagar(val)
  }
}

const pix = new Pix()
const boleto = new Boleto()

const p1 = new pagamento(pix)
const p2 = new pagamento(boleto)

p1.init(500)
p2.init(530)