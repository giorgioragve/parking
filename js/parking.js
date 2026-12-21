const formatPrice = (amount) => `${amount} ₾`;

const isValidHours = (hours) => hours >= 1 && hours <= 24;

function calculateFee(hours) {
    const fee = hours * 3;

    if (fee > 20) {
        return 20;
    }

    return fee;
}

function applyDiscount(price, percent) {
    return price - (price * percent) / 100;
}

const hours = Number(prompt('რამდენი საათი იდგა მანქანა? (1–24)'));

if (!isValidHours(hours)) {
    console.log('საათები არასწორია');
    alert('ჩაწერე რიცხვი 1-დან 24-მდე');
} else {
    const fee = calculateFee(hours);
    let total = fee;

    if (confirm('ამ უბნის მცხოვრები ხარ?')) {
        total = applyDiscount(fee, 50);
    }

    console.log(`საათები: ${hours}, ტარიფით: ${formatPrice(fee)}, გადასახდელი: ${formatPrice(total)}`);
    alert(`გადასახდელია ${formatPrice(total)}`);
}