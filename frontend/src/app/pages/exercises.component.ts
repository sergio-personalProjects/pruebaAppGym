import { Component, HostListener, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../core/api.service';
import { Exercise, MuscleGroup } from '../models/models';
import { getExerciseAsset, getExerciseImage } from '../core/exercise-assets';

@Component({
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="mb-8">
      <p class="mb-2 text-sm font-medium text-black/45">Biblioteca</p>
      <h1 class="text-4xl font-semibold tracking-[-0.055em]">Ejercicios.</h1>
      <p class="mt-3 max-w-2xl text-black/50">Ejercicios organizados por grupo muscular para que registrar una sesión sea rápido.</p>
    </div>

    <div class="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      @for (group of groupOrder; track group) {
        <section class="card p-6">
          <div class="mb-5 flex items-center justify-between">
            <h2 class="text-lg font-semibold">{{ labels[group] }}</h2>
            <span class="rounded-full bg-black/[0.05] px-3 py-1 text-xs text-black/45">{{ grouped[group].length }}</span>
          </div>
          <div class="space-y-2">
            @for (exercise of grouped[group]; track exercise.id) {
              <div class="overflow-hidden rounded-2xl border border-black/[0.06] bg-black/[0.02]">
                <div class="flex items-center gap-4 p-3">
                  <button type="button" class="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black" [attr.aria-label]="'Ampliar imagen de ' + exercise.name" (click)="openImage(exercise)">
                    <img [src]="exerciseImage(exercise)" [alt]="'Imagen del ejercicio: ' + exercise.name" class="h-full w-full object-cover" loading="lazy" />
                  </button>
                  <div class="min-w-0">
                    <div class="text-sm font-medium">{{ exercise.name }}</div>
                    <div class="mt-1 text-xs leading-5 text-black/40">{{ exercise.description }}</div>
                    @if (exerciseAsset(exercise); as asset) {
                      <div class="mt-2 text-[10px] font-medium uppercase tracking-[0.08em] text-black/35">Principal: {{ asset.primary }}</div>
                    }
                  </div>
                </div>
              </div>
            }
          </div>
        </section>
      }
    </div>

    @if (selectedExercise; as exercise) {
      <div
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        role="presentation"
        (click)="closeImage()"
      >
        <section
          class="relative w-full max-w-3xl rounded-3xl bg-white p-4 shadow-2xl sm:p-6"
          role="dialog"
          aria-modal="true"
          [attr.aria-label]="'Imagen ampliada: ' + exercise.name"
          (click)="$event.stopPropagation()"
        >
          <button
            type="button"
            class="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-3xl leading-none text-black/70 shadow transition hover:bg-white hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            aria-label="Cerrar imagen ampliada"
            (click)="closeImage()"
          >&times;</button>
          <div class="flex min-h-[50vh] items-center justify-center overflow-hidden rounded-2xl bg-black/[0.03]">
            <img
              [src]="exerciseImage(exercise)"
              [alt]="'Imagen del ejercicio: ' + exercise.name"
              class="max-h-[75vh] w-full object-contain"
            />
          </div>
          <div class="px-2 pt-4">
            <h2 class="text-xl font-semibold">{{ exercise.name }}</h2>
            <p class="mt-1 text-sm text-black/50">{{ exercise.description }}</p>
          </div>
        </section>
      </div>
    }
  `
})
export class ExercisesComponent implements OnInit {
  private readonly api = inject(ApiService);
  selectedExercise: Exercise | null = null;
  groupOrder: MuscleGroup[] = ['pecho','hombro','triceps','biceps','Abdominales','espalda','pierna'];
  labels: Record<MuscleGroup,string> = {
    pecho:'Pecho', hombro:'Hombro', espalda:'Espalda',
    pierna:'Pierna', biceps:'Bíceps', triceps:'Tríceps', Abdominales:'Abdominales'
  };
  grouped: Record<MuscleGroup, Exercise[]> = {
    pecho: [], hombro: [], espalda: [], pierna: [], biceps: [], triceps: [], Abdominales: []
  };

  exerciseImage(exercise: Exercise): string { return getExerciseImage(exercise.id, exercise.name, exercise.muscle_group); }

  exerciseAsset(exercise: Exercise) { return getExerciseAsset(exercise.id, exercise.name, exercise.muscle_group); }

  openImage(exercise: Exercise): void { this.selectedExercise = exercise; }

  closeImage(): void { this.selectedExercise = null; }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.selectedExercise) this.closeImage();
  }

  ngOnInit(): void {
    this.api.exercises().subscribe(r => {
      for (const group of this.groupOrder) {
        this.grouped[group] = r.exercises.filter(e => e.muscle_group === group);
      }
    });
  }
}
