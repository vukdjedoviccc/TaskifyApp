import { Component, input } from '@angular/core';

@Component({
  selector: 'app-loading-overlay',
  standalone: true,
  template: 
    <div class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div class="bg-white p-6 rounded-xl">
        <div class="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
        <p class="mt-3 text-gray-700">{{ message() }}</p>
      </div>
    </div>
  
})
export class LoadingOverlayComponent {
  message = input<string>('Ucitavanje...');
}
