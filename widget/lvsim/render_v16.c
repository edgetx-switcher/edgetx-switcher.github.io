/* Rendu des formes du widget SwPage avec le VRAI moteur de dessin LVGL d'EdgeTX 2.12.5.
 *
 * Reproduit, pour chaque primitive, ce que fait le firmware :
 *   lcd.drawFilledRectangle -> BitmapBuffer::drawFilledRect  (applyClippingRect puis lv_draw_rect)
 *   lcd.drawRectangle       -> BitmapBuffer::drawRect        (4 x drawFilledRect)
 *   lcd.drawAnnulus/drawPie -> BitmapBuffer::drawAnnulusSector (angles - 90, lv_draw_arc)
 *
 * Entree (stdin), une primitive par ligne :
 *   Z w h                     taille de la zone (clipping), origine ox oy : "O ox oy"
 *   F x y w h r g b           rectangle plein
 *   R x y w h t r g b         rectangle (epaisseur t)
 *   A cx cy r1 r2 a0 a1 r g b secteur d'anneau (r1 = 0 : part de camembert)
 * Sortie : image RGB888 brute 480x320 dans argv[2] ; fond initial : argv[1] (RGB888 brut).
 */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "lvgl.h"

#define W 480
#define H 320

static lv_color_t cbuf[W * H];
static lv_obj_t *canvas;
static int ox = 0, oy = 0, zw = W, zh = H;

static void flush_cb(lv_disp_drv_t *d, const lv_area_t *a, lv_color_t *c) { lv_disp_flush_ready(d); }

/* BitmapBuffer::applyClippingRect (zone du widget) */
static int clip(int *x, int *y, int *w, int *h)
{
  int xmin = ox, ymin = oy, xmax = ox + zw, ymax = oy + zh;
  if (*h < 0) { *y += *h; *h = -*h; }
  if (*w < 0) { *x += *w; *w = -*w; }
  if (*x >= xmax || *y >= ymax) return 0;
  if (*y < ymin) { *h += *y - ymin; *y = ymin; }
  if (*x < xmin) { *w += *x - xmin; *x = xmin; }
  if (*y + *h > ymax) *h = ymax - *y;
  if (*x + *w > xmax) *w = xmax - *x;
  return *h > 0 && *w > 0;
}

static void fill(int x, int y, int w, int h, int r, int g, int b)
{
  x += ox; y += oy;
  if (!clip(&x, &y, &w, &h)) return;
  lv_draw_rect_dsc_t d;
  lv_draw_rect_dsc_init(&d);
  d.bg_opa = LV_OPA_COVER;
  d.bg_color = lv_color_make(r, g, b);
  lv_canvas_draw_rect(canvas, x, y, w, h, &d);
}

static void arc(int x, int y, int r1, int r2, int a0, int a1, int r, int g, int b)
{
  x += ox; y += oy;
  if (a1 == a0) a1 += 1;
  a0 -= 90; if (a0 < 0) a0 += 360;
  a1 -= 90; if (a1 < 0) a1 += 360;
  lv_draw_arc_dsc_t d;
  lv_draw_arc_dsc_init(&d);
  d.width = r2 - r1;
  d.opa = LV_OPA_COVER;
  d.color = lv_color_make(r, g, b);
  lv_canvas_draw_arc(canvas, x, y, r2, a0, a1, &d);
}

int main(int argc, char **argv)
{
  lv_init();
  static lv_disp_draw_buf_t db;
  static lv_color_t dbuf[W * 40];
  lv_disp_draw_buf_init(&db, dbuf, NULL, W * 40);
  static lv_disp_drv_t drv;
  lv_disp_drv_init(&drv);
  drv.hor_res = W; drv.ver_res = H; drv.flush_cb = flush_cb; drv.draw_buf = &db;
  lv_disp_drv_register(&drv);

  FILE *f = fopen(argv[1], "rb");
  for (int i = 0; i < W * H; i++) {
    unsigned char p[3] = {0, 0, 0};
    if (f) fread(p, 1, 3, f);
    cbuf[i] = lv_color_make(p[0], p[1], p[2]);
  }
  if (f) fclose(f);

  canvas = lv_canvas_create(lv_scr_act());
  lv_canvas_set_buffer(canvas, cbuf, W, H, LV_IMG_CF_TRUE_COLOR);

  char line[256];
  while (fgets(line, sizeof line, stdin)) {
    int a[10];
    if (line[0] == 'O') { sscanf(line + 1, "%d %d", &ox, &oy); }
    else if (line[0] == 'Z') { sscanf(line + 1, "%d %d", &zw, &zh); }
    else if (line[0] == 'F') {
      sscanf(line + 1, "%d %d %d %d %d %d %d", a, a + 1, a + 2, a + 3, a + 4, a + 5, a + 6);
      fill(a[0], a[1], a[2], a[3], a[4], a[5], a[6]);
    }
    else if (line[0] == 'R') {
      sscanf(line + 1, "%d %d %d %d %d %d %d %d", a, a + 1, a + 2, a + 3, a + 4, a + 5, a + 6, a + 7);
      int x = a[0], y = a[1], w = a[2], h = a[3], t = a[4] & 0xFF;
      fill(x, y, t, h, a[5], a[6], a[7]);
      fill(x + w - t, y, t, h, a[5], a[6], a[7]);
      fill(x, y, w, t, a[5], a[6], a[7]);
      fill(x, y + h - t, w, t, a[5], a[6], a[7]);
    }
    else if (line[0] == 'A') {
      sscanf(line + 1, "%d %d %d %d %d %d %d %d %d", a, a + 1, a + 2, a + 3, a + 4, a + 5, a + 6, a + 7, a + 8);
      arc(a[0], a[1], a[2], a[3], a[4], a[5], a[6], a[7], a[8]);
    }
  }

  f = fopen(argv[2], "wb");
  for (int i = 0; i < W * H; i++) {
    lv_color_t c = cbuf[i];
    /* meme conversion 565 -> 888 que le banc Python (flag2rgb) */
    unsigned char p[3] = { (unsigned char)(c.ch.red * 255 / 31), (unsigned char)(c.ch.green * 255 / 63), (unsigned char)(c.ch.blue * 255 / 31) };
    fwrite(p, 1, 3, f);
  }
  fclose(f);
  return 0;
}
