import { useState } from "react";
import "./contato.css";

export default function Contato() {
    const [status, setStatus] = useState("");

    const [formData, setFormData] = useState({
        nome: "",
        email: "",
        telefone: "",
        assunto: "",
        mensagem: ""
    });

    const [open, setOpen] = useState(false);

    function handleChange(e) {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    }

    function handleSelect(value) {
        setFormData(prev => ({ ...prev, assunto: value }));
        setOpen(false);
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setStatus("enviando");

        try {
            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/novo-lead`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(formData)
                }
            );

            const data = await response.json();

            if (data.ok) {
                setStatus("sucesso");
                setFormData({ nome: "", email: "", telefone: "", assunto: "", mensagem: "" });
            } else {
                setStatus("erro");
            }
        } catch (error) {
            setStatus("erro");
        }
    }

    return (
        <section className="contato_container" id="contato">
            <form className="contato_form" onSubmit={handleSubmit}>
                <h2>CONTATOS</h2>

                <input
                    type="text"
                    name="nome"
                    placeholder="Nome:"
                    value={formData.nome}
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email:"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <input
                    type="tel"
                    name="telefone"
                    placeholder="Telefone:"
                    value={formData.telefone}
                    onChange={handleChange}
                    required
                />
                
                <div className="custom_select">
                    
                    <div
                        className="select_display"
                        onClick={() => setOpen(!open)}
                    >
                        {formData.assunto || "Assunto:"}
                        <span className="arrow">{open ? "▲" : "▼"}</span>
                    </div>

                    {open && (
                        <ul className="select_options">
                            <li onClick={() => handleSelect("Customização")}>
                                Customização
                            </li>
                            <li onClick={() => handleSelect("Manutenção")}>
                                Manutenção
                            </li>
                            <li onClick={() => handleSelect("Orçamento")}>
                                Orçamento
                            </li>
                            <li onClick={() => handleSelect("Dúvida")}>
                                Dúvida
                            </li>
                        </ul>
                    )}
                </div>

                <textarea
                    name="mensagem"
                    placeholder="Mensagem:"
                    rows={4}
                    value={formData.mensagem}
                    onChange={handleChange}
                    required
                />
                {status === "enviando" && <p style={{color:"#aaa", fontSize:"0.8rem"}}>Enviando...</p>}
                {status === "sucesso"  && <p style={{color:"green", fontSize:"0.8rem"}}>✅ Mensagem enviada! Entraremos em contato via WhatsApp.</p>}
                {status === "erro"     && <p style={{color:"red", fontSize:"0.8rem"}}>❌ Erro ao enviar. Tente novamente.</p>}

                <button type="submit" className="button_Env" disabled={status === "enviando"}>
                    {status === "enviando" ? "..." : "Enviar"}
                </button>
            </form>

            <div className="contato_info">
                <p>
                    Entre em contato através dos canais abaixo <br />
                    ou do formulário ao lado.
                </p>

                <p>Email: gnomogarage@gmail.com</p>
                <p>Whatsapp: +55 (48) 99930-0782</p>

            </div>
        </section>
    );
}
