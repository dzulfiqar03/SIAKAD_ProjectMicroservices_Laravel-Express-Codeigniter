<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class SiswaSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('siswas')->insert([
            [
                'nama' => 'Andi',
                'umur' => 15,
                'kelas' => '10A',
                'created_at' => now(),
                'updated_at' => now()
            ],
            [
                'nama' => 'Budi',
                'umur' => 16,
                'kelas' => '11B',
                'created_at' => now(),
                'updated_at' => now()
            ],
            [
                'nama' => 'Citra',
                'umur' => 15,
                'kelas' => '10C',
                'created_at' => now(),
                'updated_at' => now()
            ],
            [
                'nama' => 'Dewi',
                'umur' => 17,
                'kelas' => '12A',
                'created_at' => now(),
                'updated_at' => now()
            ],
            [
                'nama' => 'Eka',
                'umur' => 16,
                'kelas' => '11C',
                'created_at' => now(),
                'updated_at' => now()
            ]
        ]);
    }
}
