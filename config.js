// Links de checkout Cakto (preencher). Fluxo: front -> up1 -> (no) down -> up2 -> up3 -> gracias
window.RUTA = {
  CHECKOUT: { up1:'#', down:'#', up2:'#', up3:'#' },
  NEXT: { up1:'up2.html', down:'up2.html', up2:'up3.html', up3:'gracias.html' },
  DECLINE: { up1:'downsell.html', down:'up2.html', up2:'up3.html', up3:'gracias.html' },
  ACCESS_URL: 'acceso.html'
};
