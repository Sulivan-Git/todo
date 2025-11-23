@extends('layouts.app')

@section('conteudo')
    <h1>Criar Nova Tarefa</h1>

    <form action="{{ route('tarefas.store') }}" method="POST">
        @csrf
        <label for="titulo">Título:</label>
        <input type="text" name="titulo" id="titulo">

        <label for="descricao">Descrição:</label>
        <textarea name="descricao" id="descricao"></textarea>

        <button type="submit">Salvar</button>
    </form>
@endsection
