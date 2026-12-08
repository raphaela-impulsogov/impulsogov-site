"""Gera o QR code do Pix a partir do código "copia e cola".
Uso (o Claude roda isto quando a Comunicação enviar o código):
    python3 ferramentas/gerar_qr_pix.py "CODIGO_PIX_COPIA_E_COLA"
Cria src/assets/imagens/comum/pix-qr.svg. O site passa a mostrar o QR sozinho no lugar do quadro
amarelo. O código "copia e cola" vai em src/content/pt/apoie.yaml e en/apoie.yaml (campo doacao.pix.codigo).
Requer: pip install qrcode
"""
import sys, qrcode, qrcode.image.svg
codigo = sys.argv[1].strip()
img = qrcode.make(codigo, image_factory=qrcode.image.svg.SvgPathImage, border=0, box_size=10)
img.save('src/assets/imagens/comum/pix-qr.svg')
print('QR code salvo em src/assets/imagens/comum/pix-qr.svg')
