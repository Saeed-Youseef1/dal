import React, { useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const OrderForm = () => {
  const containerTypes = [
    "حاوية 2 ياردة",
    "حاوية 4 ياردة",
    "حاوية 6 ياردة",
    "حاوية 20 ياردة"
  ];

  const [form, setForm] = useState({
    name: '',
    phone: '',
    address: '',
    containers: [{ type: '', quantity: '1' }]
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleContainerChange = (index, e) => {
    const newContainers = [...form.containers];
    newContainers[index][e.target.name] = e.target.value;
    setForm({ ...form, containers: newContainers });
  };

  const addContainer = () => {
    setForm({
      ...form,
      containers: [...form.containers, { type: '', quantity: '1' }]
    });
  };

  const removeContainer = (index) => {
    const newContainers = form.containers.filter((_, i) => i !== index);
    setForm({ ...form, containers: newContainers });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.phone || !form.address) {
      toast.error("من فضلك أكمل جميع البيانات");
      return;
    }

    if (form.containers.some(c => !c.type || !c.quantity)) {
      toast.error("حدد نوع وكمية كل حاوية");
      return;
    }

    setIsSubmitting(true);

    let message = `*طلب إيجار حاوية من دليل مدن*\n\n`;
    message += ` الاسم: ${form.name}\n`;
    message += ` رقم الجوال: ${form.phone}\n\n`;

    form.containers.forEach((container, index) => {
      message += ` ${index + 1}: ${container.type}\n`;
      message += ` الكمية: ${container.quantity}\n\n`;
    });

    message += ` العنوان: ${form.address}\n`;

    const phoneNumber = "966595631976";
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, "_blank");

    setForm({
      name: '',
      phone: '',
      address: '',
      containers: [{ type: '', quantity: '1' }]
    });

    setIsSubmitting(false);
  };

  return (
    <div dir="rtl">
      <h3 className="text-xl font-bold mb-3 text-green-600">طلب إيجار</h3>
      <p className="text-gray-400 text-sm mb-3">
        يمكنك الآن طلب حاويات بسهولة من خلال تعبئة النموذج وهيتم التواصل معاك.
      </p>

      <form onSubmit={handleSubmit} className="space-y-3">

        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="الاسم"
          required
          className="w-full border border-gray-300 rounded px-3 py-2 text-black"
        />

        <input
          type="tel"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="رقم الجوال"
          required
          className="w-full border border-gray-300 rounded px-3 py-2 text-black"
        />

        {form.containers.map((container, index) => {
          const selectedTypes = form.containers.map(c => c.type).filter((_, i) => i !== index);
          const availableTypes = containerTypes.filter(type => !selectedTypes.includes(type));

          return (
            <div key={index} className="flex items-center gap-2">
              <select
                name="type"
                value={container.type}
                onChange={(e) => handleContainerChange(index, e)}
                required
                className="flex-1 border border-gray-300 rounded px-2 py-2 text-black"
              >
                <option value="">نوع الحاوية</option>
                {availableTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>

              <input
                type="number"
                name="quantity"
                value={container.quantity}
                onChange={(e) => handleContainerChange(index, e)}
                min="1"
                required
                className="w-20 border border-gray-300 rounded px-2 py-2 text-black"
              />

              {form.containers.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeContainer(index)}
                  className="text-red-600 font-bold text-xl"
                >
                  ✖️
                </button>
              )}
            </div>
          );
        })}

        {form.containers.length < containerTypes.length && (
          <button
            type="button"
            onClick={addContainer}
            className="w-full border text-black font-semibold py-2 px-4 rounded transition"
          >
            + إضافة حاوية
          </button>
        )}

        <textarea
          name="address"
          value={form.address}
          onChange={handleChange}
          placeholder="عنوان الموقع"
          required
          className="w-full border border-gray-300 rounded px-3 py-2 text-black h-24 resize-none"
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className={`w-full py-3 ${
            isSubmitting ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700'
          } text-white text-sm font-semibold py-2 px-4 rounded transition`}
        >
          {isSubmitting ? "جاري التحويل..." : "إرسال الطلب"}
        </button>
      </form>

      <ToastContainer />
    </div>
  );
};

export default OrderForm;
