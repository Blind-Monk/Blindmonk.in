import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, shareReplay } from 'rxjs';

export interface ServiceAdAsset {
  slug: string;
  title: string;
  filename: string;
  url: string;
  type: 'image' | 'video';
  mimeType: string;
  targetUrl: string;
}

@Injectable({
  providedIn: 'root'
})
export class ServiceAdService {
  private http = inject(HttpClient);
  private manifest$?: Observable<ServiceAdAsset[]>;

  loadManifest(): Observable<ServiceAdAsset[]> {
    if (!this.manifest$) {
      this.manifest$ = this.http
        .get<ServiceAdAsset[]>('/service-ad-assets.json')
        .pipe(shareReplay(1));
    }
    return this.manifest$;
  }
}
