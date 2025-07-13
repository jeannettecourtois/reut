<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class Student extends Authenticatable
{
    use HasApiTokens, Notifiable;

    protected $fillable = [
        'id',             // si tu veux gérer manuellement l’UUID
        'name',
        'surname',
        'email',
        'password',
        'role_id',
        'dark_theme',
        'language',
    ];

    protected $hidden = ['password', 'remember_token'];

    protected $casts = [
        'email_verified_at' => 'datetime',
    ];

    public function role(){
        return $this->belongsTo(Role::class);
    }

    public function associations(){
        return $this->belongsToMany(Association::class);
    }

    public function reservations(){
        return $this->hasMany(Reservation::class);
    }
}
