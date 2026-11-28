# Deep-Lock Terminal 

Ferramenta de bloqueio profundo e congelamento de sistema (estilo *Deep Freeze*) para distribuições Linux baseadas em Debian/Ubuntu. Permite proteger o ambiente contra alterações indesejadas, possibilitando congelar e descongelar um, vários ou todos os usuários do sistema.

---

##  Funcionalidades

* **Congelamento seletivo:** Congele um ou mais usuários específicos.
* **Controle total:** Congele ou descongele todos os usuários do sistema de uma só vez.
* **Integração com o sistema:** Funciona como um serviço nativo (`freeze`), restaurando o estado original automaticamente na inicialização via `systemd` e `rsync`.

---

##  Pré-requisitos

* Sistema operacional Linux baseado em Debian/Ubuntu (com suporte a `systemd` e `update-rc.d`).
* Pacote `rsync` instalado.
* Permissões de superusuário (`root` ou `sudo`).

---

##  Instalação

### Opção 1: Via pacote `.deb` (Recomendado)
Se você baixou o arquivo `.deb` na aba [Releases](../../releases), instale com o comando:

```bash
sudo dpkg -i deep-lock_1.0.0_all.deb
sudo apt-get install -f
```

### Opção 2: Instalação Manual
Caso esteja instalando a partir dos arquivos do repositório, copie os arquivos para `/opt/deep-lock/` e configure o serviço:

```bash
# Dê permissão de execução ao script principal
sudo chmod +x /opt/deep-lock/deep-lock

# Registre e ative o serviço de inicialização
sudo update-rc.d freeze defaults
sudo systemctl daemon-reload
sudo systemctl enable freeze
```

---

##  Como usar

Abra o terminal como administrador (`sudo`) e execute:

```bash
sudo /opt/deep-lock/deep-lock
```
*(Ou simplesmente `sudo deep-lock`, caso o atalho esteja no seu PATH).*

---

##  Aviso Importante

Esta ferramenta modifica o comportamento de gravação e restauração dos diretórios de usuário utilizando `rsync`. **Faça backup dos seus dados** antes de ativar o congelamento pela primeira vez para evitar perda acidental de arquivos.

---

##  Licença e Créditos

* **Desenvolvimento original:** DuZeru Team (`contato@duzeru.org` | [duzeru.org](http://duzeru.org))
* **Licença:** Distribuído sob a licença **GNU General Public License (GPL)**. Consulte o arquivo de licença no repositório para mais detalhes.
