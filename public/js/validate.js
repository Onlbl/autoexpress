// ===== Валідація форми контактів =====

function validateForm() {
  var valid = true;

  // Очистити попередні помилки
  clearErrors();

  // Ім'я
  var name = document.getElementById('name');
  if (name) {
    if (!name.value.trim()) {
      showError('nameError', name, "Введіть ваше ім'я");
      valid = false;
    } else if (name.value.trim().length < 2) {
      showError('nameError', name, "Ім'я занадто коротке (мінімум 2 символи)");
      valid = false;
    }
  }

  // Телефон
  var phone = document.getElementById('phone');
  if (phone) {
    var phoneVal = phone.value.trim();
    var phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
    if (!phoneVal) {
      showError('phoneError', phone, 'Введіть номер телефону');
      valid = false;
    } else if (!phoneRegex.test(phoneVal.replace(/\s/g, ''))) {
      showError('phoneError', phone, 'Введіть коректний номер телефону');
      valid = false;
    }
  }

  // Email
  var email = document.getElementById('email');
  if (email) {
    var emailVal = email.value.trim();
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailVal) {
      showError('emailError', email, 'Введіть email адресу');
      valid = false;
    } else if (!emailRegex.test(emailVal)) {
      showError('emailError', email, 'Введіть коректний email (наприклад: ivan@gmail.com)');
      valid = false;
    }
  }

  // Тип кузова
  var bodyType = document.getElementById('bodyType');
  if (bodyType) {
    if (!bodyType.value) {
      showError('bodyTypeError', bodyType, 'Оберіть тип кузова');
      valid = false;
    }
  }

  // Бюджет
  var budget = document.getElementById('budget');
  if (budget) {
    if (!budget.value) {
      showError('budgetError', budget, 'Оберіть ваш бюджет');
      valid = false;
    }
  }

  // Checkbox згоди
  var agree = document.getElementById('agree');
  if (agree) {
    if (!agree.checked) {
      showError('agreeError', null, 'Необхідно погодитись з умовами обробки даних');
      valid = false;
    }
  }

  return valid;
}

function showError(errorId, input, message) {
  var el = document.getElementById(errorId);
  if (el) el.textContent = message;
  if (input) input.classList.add('invalid');
}

function clearErrors() {
  var errorIds = ['nameError', 'phoneError', 'emailError', 'bodyTypeError', 'budgetError', 'agreeError'];
  errorIds.forEach(function(id) {
    var el = document.getElementById(id);
    if (el) el.textContent = '';
  });

  var inputs = document.querySelectorAll('.invalid');
  inputs.forEach(function(input) {
    input.classList.remove('invalid');
  });
}

// Валідація в реальному часі (при виході з поля)
document.addEventListener('DOMContentLoaded', function() {
  var form = document.getElementById('contactForm');
  if (!form) return;

  var fields = form.querySelectorAll('input, select, textarea');
  fields.forEach(function(field) {
    field.addEventListener('blur', function() {
      validateField(field);
    });

    field.addEventListener('input', function() {
      field.classList.remove('invalid');
      var errorId = field.id + 'Error';
      var errorEl = document.getElementById(errorId);
      if (errorEl) errorEl.textContent = '';
    });
  });
});

function validateField(field) {
  var id = field.id;

  if (id === 'name') {
    if (!field.value.trim()) {
      showError('nameError', field, "Введіть ваше ім'я");
    } else if (field.value.trim().length < 2) {
      showError('nameError', field, "Ім'я занадто коротке");
    }
  }

  if (id === 'phone') {
    var phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
    if (!field.value.trim()) {
      showError('phoneError', field, 'Введіть номер телефону');
    } else if (!phoneRegex.test(field.value.replace(/\s/g, ''))) {
      showError('phoneError', field, 'Коректний формат: +38 067 123 45 67');
    }
  }

  if (id === 'email') {
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!field.value.trim()) {
      showError('emailError', field, 'Введіть email');
    } else if (!emailRegex.test(field.value.trim())) {
      showError('emailError', field, 'Некоректний email');
    }
  }

  if (id === 'bodyType' && !field.value) {
    showError('bodyTypeError', field, 'Оберіть тип кузова');
  }

  if (id === 'budget' && !field.value) {
    showError('budgetError', field, 'Оберіть бюджет');
  }
}
