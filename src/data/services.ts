export interface Service {
  id: string;
  name: string;
  description?: string;
  price: string;
  duration: string;
}

export const services: Service[] = [
  { id: "1", name: "01- Cabelo", price: "R$ 50,00", duration: "30 min" },
  { id: "2", name: "01- Cabelo + Hidratação", description: "Benefícios: Evita o ressecamento, reduz o friz e deixa os fios mais saudáveis, macios e com brilho.", price: "A partir de R$ 80,00", duration: "30 min" },
  { id: "3", name: "01- A mais vendida! Hidratação na barba", description: "Reduz coceira e irritação, evita o ressecamento e estimula o crescimento.", price: "A partir de R$ 30,00", duration: "30 min" },
  { id: "4", name: "02- Cabelo + Sobrancelha", price: "R$ 65,00", duration: "30 min" },
  { id: "5", name: "03- Cabelo Kids", price: "R$ 50,00", duration: "30 min" },
  { id: "6", name: "04- Cabelo + Barba", price: "R$ 100,00", duration: "60 min" },
  { id: "7", name: "05- Barba com toalha quente", price: "R$ 45,00", duration: "30 min" },
  { id: "8", name: "05- Barba + Depilação nariz", price: "R$ 65,00", duration: "30 min" },
  { id: "9", name: "05- Barba + Depilação orelha", price: "R$ 65,00", duration: "30 min" },
  { id: "10", name: "05- Barba + Hidratação", price: "A partir de R$ 75,00", duration: "30 min" },
  { id: "11", name: "06- Barba terapia", description: "Inclui massageador, vapor de ozônio e esfoliação facial.", price: "R$ 80,00", duration: "60 min" },
  { id: "12", name: "07- Barba + sobrancelha", price: "R$ 60,00", duration: "30 min" },
  { id: "13", name: "08- Cabelo + Depilação nariz", description: "Depilação no nariz ou na orelha.", price: "R$ 70,00", duration: "30 min" },
  { id: "14", name: "09- Corte + Barba terapia", description: "Barba terapia inclui Massageador, vapor de ozônio e esfoliação facial.", price: "R$ 130,00", duration: "60 min" },
  { id: "15", name: "Alisamento cabelo", price: "R$ 40,00", duration: "30 min" },
  { id: "16", name: "Cabelo raspado na máquina e barba", description: "Para clientes que passam somente uma máquina na cabeça toda.", price: "R$ 70,00", duration: "60 min" },
  { id: "17", name: "Cabelo raspado navalha + barba", price: "R$ 80,00", duration: "60 min" },
  { id: "18", name: "Cabelo somente tesoura", price: "R$ 50,00", duration: "30 min" },
  { id: "19", name: "Cabelo + Depilação orelha", price: "R$ 70,00", duration: "30 min" },
  { id: "20", name: "Camuflagem para cabelos brancos", description: "Procedimento que retira o excesso de fios brancos deixando-os acinzentados a gosto do cliente.", price: "R$ 40,00", duration: "30 min" },
  { id: "21", name: "Cone Hindu", description: "Cone que ajuda no tratamento para quem tem Renite, sinusite, bronquite, dor de ouvido... tecnologia de extrato de mel.", price: "R$ 30,00", duration: "30 min" },
  { id: "22", name: "Corte + Barba + Sobrancelha", price: "R$ 115,00", duration: "60 min" },
  { id: "23", name: "Corte + Freestyle", description: "Corte com desenho.", price: "R$ 65,00", duration: "30 min" },
  { id: "24", name: "Depilar nariz e orelha na cera quente", price: "R$ 35,00", duration: "30 min" },
  { id: "25", name: "Extração de cravos e esfoliação", description: "Esfoliação profunda na pele e extração de cravos com produtos específicos para cuidados com a pele.", price: "R$ 50,00", duration: "30 min" },
  { id: "26", name: "Hidratação Cabelo", description: "Indicado para cabelos ressecados, opacos ou com frizz. Devolvendo o brilho, nutrientes e a maciez dos fios.", price: "R$ 30,00", duration: "30 min" },
  { id: "27", name: "Limpeza de pele profunda", description: "Limpeza que conta também com equipamentos que fazem a sucção dos cravos com maior potencial, argila branca.", price: "R$ 75,00", duration: "60 min" },
  { id: "28", name: "Limpeza de pele Tradicional", description: "Limpeza tradicional com mascara negra e produtos para hidratação da pele.", price: "R$ 75,00", duration: "60 min" },
  { id: "29", name: "Luzes (tradicional) amarela", description: "Agendamento desse serviço somente por via whatsapp!", price: "R$ 90,00", duration: "60 min" },
  { id: "30", name: "Luzes platinada", description: "Agendamento para esse serviço somente via whatsapp!", price: "R$ 130,00", duration: "60 min" },
  { id: "31", name: "Pezinho do cabelo", price: "R$ 20,00", duration: "30 min" },
  { id: "32", name: "Pigmentação na Barba", description: "Retira os fios brancos que incomodam e ajuda a disfarçar falhas indesejadas.", price: "R$ 30,00", duration: "30 min" },
  { id: "33", name: "Pigmentação no Cabelo", description: "Retira o excesso de fios brancos e ajuda a disfarçar falhas.", price: "R$ 30,00", duration: "30 min" },
  { id: "34", name: "Progressiva no cabelo", description: "Aconselhamos combinar horários para esse serviço por via whatsapp.", price: "R$ 85,00", duration: "30 min" },
  { id: "35", name: "Raspar a cabeça na navalha", price: "R$ 30,00", duration: "30 min" }
];
