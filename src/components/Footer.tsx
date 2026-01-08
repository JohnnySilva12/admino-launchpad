const Footer = () => {
  return (
    <footer className="bg-foreground text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        {/* Main footer content */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div>
            <h3 className="text-xl font-bold mb-4">Admino Advanced Formula</h3>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Suplemento desenvolvido com os mais altos padrões de qualidade para 
              promover sua saúde e bem-estar de forma natural e eficaz.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Links Rápidos</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li><a href="#beneficios" className="hover:text-primary-foreground transition-colors">Benefícios</a></li>
              <li><a href="#depoimentos" className="hover:text-primary-foreground transition-colors">Depoimentos</a></li>
              <li><a href="#comprar" className="hover:text-primary-foreground transition-colors">Comprar</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Contato</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Atendimento</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li>SAC: 0800 123 4567</li>
              <li>WhatsApp: (11) 99999-9999</li>
              <li>contato@admino.com.br</li>
              <li>Seg a Sex, 9h às 18h</li>
            </ul>
          </div>
        </div>

        {/* Legal section */}
        <div className="border-t border-primary-foreground/20 pt-8">
          <div className="bg-primary-foreground/5 rounded-xl p-6 mb-8">
            <h4 className="font-semibold text-sm mb-3 text-secondary">
              ⚠️ Aviso Legal e Termos de Uso
            </h4>
            <p className="text-xs text-primary-foreground/60 leading-relaxed mb-4">
              <strong>ADVERTÊNCIA:</strong> Este produto é um suplemento alimentar e não substitui 
              uma alimentação equilibrada e hábitos de vida saudáveis. Os resultados podem variar 
              de pessoa para pessoa. Não se destina a diagnosticar, tratar, curar ou prevenir 
              qualquer doença. Consulte sempre um médico ou nutricionista antes de iniciar 
              qualquer suplementação, especialmente se estiver grávida, amamentando, tomando 
              medicamentos ou tiver alguma condição de saúde pré-existente.
            </p>
            <p className="text-xs text-primary-foreground/60 leading-relaxed mb-4">
              <strong>TERMOS DE USO:</strong> Ao adquirir este produto, você concorda com nossos 
              termos e condições de venda. Os depoimentos apresentados são de clientes reais, 
              porém os resultados individuais podem variar. As imagens são meramente ilustrativas. 
              Produto registrado conforme legislação sanitária vigente.
            </p>
            <p className="text-xs text-primary-foreground/60 leading-relaxed">
              <strong>CONTRAINDICAÇÕES:</strong> Não recomendado para menores de 18 anos, 
              gestantes, lactantes e pessoas com hipersensibilidade aos componentes da fórmula. 
              Mantenha fora do alcance de crianças. Armazenar em local fresco e seco.
            </p>
          </div>

          {/* Copyright */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-primary-foreground/50">
            <p>© 2024 Admino Advanced Formula. Todos os direitos reservados.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-primary-foreground transition-colors">Política de Privacidade</a>
              <a href="#" className="hover:text-primary-foreground transition-colors">Termos de Serviço</a>
              <a href="#" className="hover:text-primary-foreground transition-colors">Trocas e Devoluções</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
