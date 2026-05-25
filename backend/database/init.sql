-- Criação do banco de dados e tabelas para o TechStock
CREATE DATABASE IF NOT EXISTS techstock;
USE techstock;

CREATE TABLE IF NOT EXISTS usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  senha VARCHAR(255) NOT NULL,
  tipo ENUM('admin','funcionario') DEFAULT 'funcionario',
  criado_em DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS fornecedores (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  contato VARCHAR(100),
  criado_em DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS pecas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  codigo VARCHAR(50) NOT NULL UNIQUE,
  categoria VARCHAR(50),
  marca VARCHAR(50),
  quantidade INT DEFAULT 0,
  valor_unitario DECIMAL(10,2),
  quantidade_minima INT DEFAULT 0,
  fornecedor_id INT,
  data_cadastro DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (fornecedor_id) REFERENCES fornecedores(id)
);

CREATE TABLE IF NOT EXISTS movimentacoes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  tipo ENUM('entrada','saida') NOT NULL,
  peca_id INT NOT NULL,
  quantidade INT NOT NULL,
  usuario_id INT,
  data DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (peca_id) REFERENCES pecas(id),
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
);

CREATE TABLE IF NOT EXISTS consertos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  cliente VARCHAR(100) NOT NULL,
  equipamento VARCHAR(100) NOT NULL,
  defeito VARCHAR(255),
  tecnico_id INT,
  valor_servico DECIMAL(10,2),
  data DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (tecnico_id) REFERENCES usuarios(id)
);

CREATE TABLE IF NOT EXISTS pecas_conserto (
  id INT AUTO_INCREMENT PRIMARY KEY,
  conserto_id INT NOT NULL,
  peca_id INT NOT NULL,
  quantidade INT NOT NULL,
  FOREIGN KEY (conserto_id) REFERENCES consertos(id),
  FOREIGN KEY (peca_id) REFERENCES pecas(id)
);
