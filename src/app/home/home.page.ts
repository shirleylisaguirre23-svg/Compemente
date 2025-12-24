import { Component } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { IonAvatar, IonButton, IonCard, IonCardContent, IonHeader, IonToolbar, IonTitle, IonContent } from "@ionic/angular/standalone";

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonContent, IonTitle, IonToolbar, IonHeader, IonCardContent, IonCard, IonButton, IonAvatar],
})
export class HomePage {

  contador: number = 0;
  texto: string = 'Texto inicial';

  constructor(private alertController: AlertController) {}

  // ✅ CICLO DE VIDA CORRECTO EN IONIC
  ionViewWillEnter() {
    const contadorGuardado = localStorage.getItem('contador');
    const textoGuardado = localStorage.getItem('texto');

    this.contador = contadorGuardado ? Number(contadorGuardado) : 0;
    this.texto = textoGuardado ? textoGuardado : 'Texto inicial';
  }

  async mostrarMensaje() {
    const alert = await this.alertController.create({
      header: 'Ionic',
      message: 'Datos guardados correctamente 💾',
      buttons: ['OK'],
    });

    await alert.present();
  }

  contadorClicks() {
    this.contador++;
    localStorage.setItem('contador', this.contador.toString());
  }

  cambiarTexto() {
    const nuevoTexto = `Texto cambiado a las ${new Date().toLocaleTimeString()}`;
    this.texto = nuevoTexto;
    localStorage.setItem('texto', nuevoTexto);
  }
} // <--- Esta llave cierra la clase

