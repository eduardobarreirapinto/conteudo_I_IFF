# Créditos de ativos 3D

## Modelo de estudante do salão de jogos

- **Ativo original:** [Typing Japanese Man](https://sketchfab.com/3d-models/typing-japanese-man-35578261554f48b9aab0888f7a28802e)
- **Autor e licença:** ddd; [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/).
- **Uso:** o GLB `src/assets/shared/aluno_digitando.glb` continua sendo usado no salão de jogos e não foi alterado.

## Avatares de estudantes usados na biblioteca

- **Ativos originais:** [Rocketbox Female Adult 01](https://shapeweld.com/free-vrm-models/rocketbox-female-adult-01) e [Rocketbox Male Adult 04](https://shapeweld.com/free-vrm-models/rocketbox-male-adult-04), conversões dos avatares [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox).
- **Autor e licença:** Microsoft; [MIT](https://github.com/microsoft/Microsoft-Rocketbox/blob/master/LICENSE.md). A cópia integral da licença acompanha os modelos em `tools/blender/source-assets/rocketbox/LICENSE.md`.
- **Adaptação:** os dois avatares foram colocados em postura sentada de leitura, com as mãos apoiadas na mesa, inclinação do olhar para os livros, respiração lenta e pequenos movimentos dos dedos. As texturas originais distinguem os estudantes: blusa rosa e jeans; moletom, camiseta estampada e calça cargo. Não há animação de digitação. O GLB do salão de jogos permanece inalterado.
- **Arquivos de origem:** mantidos em `tools/blender/source-assets/rocketbox/` para permitir a regeneração do modelo integrado.

## Avatares de estudantes que circulam no campus

- **Ativos originais:** [Rocketbox Female Adult 02](https://shapeweld.com/free-vrm-models/rocketbox-female-adult-02) e [Rocketbox Male Adult 01](https://shapeweld.com/free-vrm-models/rocketbox-male-adult-01), avatares diferentes dos usados na biblioteca e conversões dos modelos [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox).
- **Autor e licença:** Microsoft; [MIT](https://github.com/microsoft/Microsoft-Rocketbox/blob/master/LICENSE.md). As cópias da licença acompanham cada VRM em `tools/blender/source-assets/rocketbox/campus/`.
- **Adaptação:** os ciclos Walk, Idle e Talk foram criados no Blender. Os GLBs exportados são carregados pela cena externa para que cada avatar percorra o campus sem reutilizar os personagens da biblioteca.
- **Arquivos de origem:** mantidos em `tools/blender/source-assets/rocketbox/campus/`; o gerador é `tools/blender/create_campus_students.py`.

## Retrato estilizado de Tony Stark

- **Referência visual:** fotografia fornecida pelo usuário.
- **Criação:** ilustração geométrica gerada por IA para combinar com os demais retratos da galeria; sem logotipos ou moldura adicionados.
- **Uso:** centro da galeria do Salão de Jogos.
