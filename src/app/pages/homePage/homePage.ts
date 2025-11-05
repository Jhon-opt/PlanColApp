import { AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, signal, ViewChild, inject } from '@angular/core';
import { PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import maplibregl from 'maplibre-gl';

@Component({
  selector: 'home-page',
  templateUrl: './homePage.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `:host {
  display: block;
}

#map {
  width: 100%;
  height: 100%;
}`
})
export default class HomePage implements AfterViewInit {
  @ViewChild('map') divElementRef!: ElementRef;

  private platformId = inject(PLATFORM_ID);

  map = signal<maplibregl.Map | null>(null);
  zoom = signal(12);

  theme = signal<'light' | 'dark'>('light');

  styles = {
    light: 'https://tiles.stadiamaps.com/styles/alidade_smooth.json',
    dark: 'https://tiles.stadiamaps.com/styles/alidade_smooth_dark.json'
  };

  ngAfterViewInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.initMap();
    }
  }

  initMap() {
  const map = new maplibregl.Map({
    container: this.divElementRef.nativeElement,
    style: this.styles[this.theme()],
    center: [-74.08175, 4.60971],
    zoom: this.zoom(),
    minZoom: 10,
    maxZoom: 18,
    //scrollZoom: { speed: 0.2 } // 👈 suaviza el zoom de la rueda
  });

  map.addControl(new maplibregl.NavigationControl(), 'top-right');
  this.map.set(map);

  // Sync zoom state
  map.on('zoomend', () => this.zoom.set(map.getZoom()));
}



  toggleTheme() {
  const next = this.theme() === 'light' ? 'dark' : 'light';
  this.theme.set(next);

  const map = this.map();
  if (!map) return;

  map.setStyle(this.styles[next]);

  map.once('style.load', () => {
    map.setMinZoom(10);
    map.setMaxZoom(18);
    map.scrollZoom.setWheelZoomRate(1/240); // 👈 opcional: zoom aún más suave
  });
}


}
