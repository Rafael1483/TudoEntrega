// ===== CÁLCULO DE SALÁRIO DO ENTREGADOR =====

const SALARY_BASE = {
    'moto': 2500,
    'carro': 3000,
    'bicicleta': 1800,
    'eletrica': 2200
};

const EXPERIENCE_MULTIPLIER = {
    '0-6': 1.0,
    '6-12': 1.15,
    '1-2': 1.25,
    '2-5': 1.40,
    '5+': 1.60
};

const DELIVERY_BONUS = {
    '0-50': 0,
    '50-100': 200,
    '100-200': 500,
    '200+': 1000
};

function calculateSalary() {
    const experience = document.querySelector('select[name="experience"]')?.value;
    const vehicle = document.querySelector('select[name="vehicle"]')?.value;
    const deliveries = document.querySelector('select[name="deliveriesPerMonth"]')?.value;
    
    if (!experience || !vehicle || !deliveries) {
        // Se algum campo não está preenchido, mostrar 0
        updateSalaryDisplay(0, 0, 0, 0);
        return;
    }
    
    const baseVehicle = SALARY_BASE[vehicle] || 2500;
    const experienceMultiplier = EXPERIENCE_MULTIPLIER[experience] || 1.0;
    const bonus = DELIVERY_BONUS[deliveries] || 0;
    
    const baseSalary = baseVehicle;
    const withExperience = Math.round(baseVehicle * experienceMultiplier);
    const estimated = withExperience + bonus;
    
    updateSalaryDisplay(baseSalary, experienceMultiplier, bonus, estimated);
}

function updateSalaryDisplay(base, multiplier, bonus, total) {
    // Atualizar salário base
    const baseSalaryEl = document.getElementById('baseSalary');
    if (baseSalaryEl) {
        baseSalaryEl.textContent = `R$ ${base.toLocaleString('pt-BR')}`;
    }
    
    // Atualizar multiplicador
    const multiplierEl = document.getElementById('multiplier');
    if (multiplierEl) {
        multiplierEl.textContent = `${multiplier.toFixed(2)}x`;
    }
    
    // Atualizar bônus
    const bonusEl = document.getElementById('bonus');
    if (bonusEl) {
        bonusEl.textContent = `R$ ${bonus.toLocaleString('pt-BR')}`;
    }
    
    // Atualizar total
    const totalEl = document.querySelector('.salary-estimate');
    if (totalEl) {
        totalEl.textContent = `R$ ${total.toLocaleString('pt-BR')}`;
    }
}

// Inicializar quando o documento estiver pronto
document.addEventListener('DOMContentLoaded', function() {
    // Adicionar listeners aos selects
    const selects = document.querySelectorAll('select[name="experience"], select[name="vehicle"], select[name="deliveriesPerMonth"]');
    selects.forEach(select => {
        select.addEventListener('change', calculateSalary);
    });
});
