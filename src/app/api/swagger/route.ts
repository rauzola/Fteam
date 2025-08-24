import { NextResponse } from 'next/server'

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  })
}

export async function GET() {
  const swaggerDocument = {
    openapi: '3.0.0',
    info: {
      title: 'FTeam Todo API',
      description: 'API para gerenciamento de tarefas do FTeam',
      version: '1.0.0',
      contact: {
        name: 'FTeam',
        email: 'contato@fteam.com'
      }
    },
    servers: [
      {
        url: process.env.NODE_ENV === 'production' 
          ? 'https://seu-dominio.com' 
          : 'http://localhost:3000',
        description: process.env.NODE_ENV === 'production' ? 'Servidor de Produção' : 'Servidor de Desenvolvimento'
      }
    ],
    tags: [
      {
        name: 'Tarefas',
        description: 'Operações relacionadas às tarefas'
      }
    ],
    paths: {
      '/api/todos': {
        get: {
          summary: 'Listar todas as tarefas',
          description: 'Retorna uma lista de todas as tarefas ordenadas por data de criação',
          tags: ['Tarefas'],
          responses: {
            '200': {
              description: 'Lista de tarefas retornada com sucesso',
              content: {
                'application/json': {
                  schema: {
                    type: 'array',
                    items: {
                      $ref: '#/components/schemas/Todo'
                    }
                  }
                }
              }
            },
            '500': {
              description: 'Erro interno do servidor',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      error: {
                        type: 'string'
                      },
                      details: {
                        type: 'string'
                      }
                    }
                  }
                }
              }
            }
          }
        },
        post: {
          summary: 'Criar uma nova tarefa',
          description: 'Cria uma nova tarefa no sistema',
          tags: ['Tarefas'],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['title'],
                  properties: {
                    title: {
                      type: 'string',
                      description: 'Título da tarefa',
                      example: 'Estudar React'
                    },
                    description: {
                      type: 'string',
                      description: 'Descrição da tarefa',
                      example: 'Revisar hooks e componentes'
                    },
                    priority: {
                      type: 'string',
                      enum: ['low', 'medium', 'high'],
                      default: 'medium',
                      description: 'Prioridade da tarefa',
                      example: 'high'
                    },
                    due_date: {
                      type: 'string',
                      format: 'date-time',
                      description: 'Data de vencimento da tarefa',
                      example: '2024-12-31T23:59:59Z'
                    }
                  }
                }
              }
            }
          },
          responses: {
            '201': {
              description: 'Tarefa criada com sucesso',
              content: {
                'application/json': {
                  schema: {
                    $ref: '#/components/schemas/Todo'
                  }
                }
              }
            },
            '400': {
              description: 'Dados inválidos',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      error: {
                        type: 'string'
                      }
                    }
                  }
                }
              }
            },
            '500': {
              description: 'Erro interno do servidor',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      error: {
                        type: 'string'
                      },
                      details: {
                        type: 'string'
                      }
                    }
                  }
                }
              }
            }
          }
        }
      },
      '/api/todos/{id}': {
        get: {
          summary: 'Buscar uma tarefa pelo ID',
          description: 'Retorna uma tarefa específica baseada no ID fornecido',
          tags: ['Tarefas'],
          parameters: [
            {
              in: 'path',
              name: 'id',
              required: true,
              schema: {
                type: 'string',
                format: 'uuid'
              },
              description: 'ID único da tarefa',
              example: '123e4567-e89b-12d3-a456-426614174000'
            }
          ],
          responses: {
            '200': {
              description: 'Tarefa encontrada com sucesso',
              content: {
                'application/json': {
                  schema: {
                    $ref: '#/components/schemas/Todo'
                  }
                }
              }
            },
            '404': {
              description: 'Tarefa não encontrada',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      error: {
                        type: 'string'
                      }
                    }
                  }
                }
              }
            },
            '500': {
              description: 'Erro interno do servidor',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      error: {
                        type: 'string'
                      },
                      details: {
                        type: 'string'
                      }
                    }
                  }
                }
              }
            }
          }
        },
        put: {
          summary: 'Atualizar uma tarefa existente',
          description: 'Atualiza uma tarefa existente com os dados fornecidos',
          tags: ['Tarefas'],
          parameters: [
            {
              in: 'path',
              name: 'id',
              required: true,
              schema: {
                type: 'string',
                format: 'uuid'
              },
              description: 'ID único da tarefa',
              example: '123e4567-e89b-12d3-a456-426614174000'
            }
          ],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    title: {
                      type: 'string',
                      description: 'Título da tarefa',
                      example: 'Estudar React - Atualizado'
                    },
                    description: {
                      type: 'string',
                      description: 'Descrição da tarefa',
                      example: 'Revisar hooks e componentes atualizados'
                    },
                    completed: {
                      type: 'boolean',
                      description: 'Status de conclusão da tarefa',
                      example: true
                    },
                    priority: {
                      type: 'string',
                      enum: ['low', 'medium', 'high'],
                      description: 'Prioridade da tarefa',
                      example: 'high'
                    },
                    due_date: {
                      type: 'string',
                      format: 'date-time',
                      description: 'Data de vencimento da tarefa',
                      example: '2024-12-31T23:59:59Z'
                    }
                  }
                }
              }
            }
          },
          responses: {
            '200': {
              description: 'Tarefa atualizada com sucesso',
              content: {
                'application/json': {
                  schema: {
                    $ref: '#/components/schemas/Todo'
                  }
                }
              }
            },
            '404': {
              description: 'Tarefa não encontrada',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      error: {
                        type: 'string'
                      }
                    }
                  }
                }
              }
            },
            '500': {
              description: 'Erro interno do servidor',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      error: {
                        type: 'string'
                      },
                      details: {
                        type: 'string'
                      }
                    }
                  }
                }
              }
            }
          }
        },
        delete: {
          summary: 'Excluir uma tarefa',
          description: 'Remove uma tarefa do sistema',
          tags: ['Tarefas'],
          parameters: [
            {
              in: 'path',
              name: 'id',
              required: true,
              schema: {
                type: 'string',
                format: 'uuid'
              },
              description: 'ID único da tarefa',
              example: '123e4567-e89b-12d3-a456-426614174000'
            }
          ],
          responses: {
            '200': {
              description: 'Tarefa excluída com sucesso',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      message: {
                        type: 'string',
                        example: 'Tarefa excluída com sucesso'
                      }
                    }
                  }
                }
              }
            },
            '404': {
              description: 'Tarefa não encontrada',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      error: {
                        type: 'string'
                      }
                    }
                  }
                }
              }
            },
            '500': {
              description: 'Erro interno do servidor',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      error: {
                        type: 'string'
                      },
                      details: {
                        type: 'string'
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    components: {
      schemas: {
        Todo: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              format: 'uuid',
              description: 'ID único da tarefa',
              example: '123e4567-e89b-12d3-a456-426614174000'
            },
            title: {
              type: 'string',
              description: 'Título da tarefa',
              example: 'Estudar React'
            },
            description: {
              type: 'string',
              nullable: true,
              description: 'Descrição da tarefa',
              example: 'Revisar hooks e componentes'
            },
            completed: {
              type: 'boolean',
              description: 'Status de conclusão da tarefa',
              example: false
            },
            priority: {
              type: 'string',
              enum: ['low', 'medium', 'high'],
              description: 'Prioridade da tarefa',
              example: 'medium'
            },
            due_date: {
              type: 'string',
              format: 'date-time',
              nullable: true,
              description: 'Data de vencimento da tarefa',
              example: '2024-12-31T23:59:59Z'
            },
            created_at: {
              type: 'string',
              format: 'date-time',
              description: 'Data de criação da tarefa',
              example: '2024-01-01T00:00:00Z'
            },
            updated_at: {
              type: 'string',
              format: 'date-time',
              description: 'Data da última atualização da tarefa',
              example: '2024-01-01T00:00:00Z'
            }
          },
          required: ['id', 'title', 'completed', 'priority', 'created_at', 'updated_at']
        }
      }
    }
  }

  return NextResponse.json(swaggerDocument)
}
