"""Gera o QR code do Pix a partir do código "copia e cola".
Uso (o Claude roda isto quando a Comunicação enviar o código):
    python3 ferramentas/gerar_qr_pix.py "CODIGO_PIX_COPIA_E_COLA"
Cria assets/imagens/comum/pix-qr.svg. Depois, em apoie.html, troque o quadro
amarelo "QR code Pix" pela imagem e preencha o atributo data-pix do botão.
Requer: pip install qrcode
"""
import sys, qrcode, qrcode.image.svg
codigo = sys.argv[1].strip()
img = qrcode.make(codigo, image_factory=qrcode.image.svg.SvgPathImage, border=0, box_size=10)
img.save('assets/imagens/comum/pix-qr.svg')
print('QR code salvo em assets/imagens/comum/pix-qr.svg')
