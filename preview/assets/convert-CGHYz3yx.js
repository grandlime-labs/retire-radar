import"./style-BQTb2W7r.js";var e=`{
  "object": "eval",
  "id": "eval_fx_news_topics",
  "name": "News headline topic classifier",
  "created_at": 1789000000,
  "data_source_config": {
    "type": "custom",
    "schema": {
      "type": "object",
      "properties": {
        "item": {
          "type": "object",
          "properties": {
            "input": {
              "type": "string"
            },
            "ground_truth": {
              "type": "string"
            }
          },
          "required": [
            "input",
            "ground_truth"
          ]
        }
      },
      "required": [
        "item"
      ]
    }
  },
  "testing_criteria": [
    {
      "type": "string_check",
      "name": "Exact topic match",
      "input": "{{ sample.output_text }}",
      "operation": "eq",
      "reference": "{{ item.ground_truth }}"
    },
    {
      "type": "string_check",
      "name": "Topic mentioned (any case)",
      "input": "{{ sample.output_text }}",
      "operation": "ilike",
      "reference": "{{ item.ground_truth }}"
    }
  ],
  "metadata": {
    "description": "Synthetic fixture"
  }
}
`,t=`{"object":"eval.run.output_item","id":"outputitem_evalrun_fx_news_1_0","created_at":1789000110,"run_id":"evalrun_fx_news_1","eval_id":"eval_fx_news_topics","status":"pass","datasource_item_id":0,"datasource_item":{"input":"Tech Company Launches Advanced Artificial Intelligence Platform","ground_truth":"Technology"},"results":[{"name":"Exact topic match","passed":true,"score":1,"type":"string_check","sample":null},{"name":"Topic mentioned (any case)","passed":true,"score":1,"type":"string_check","sample":null}],"sample":{"input":[{"role":"developer","content":"Categorize a given news headline into one of the following topics: Technology, Markets, World, Business, or Sports.\\n\\n# Output Format\\n\\nRespond with the chosen category as a single word."},{"role":"user","content":"Tech Company Launches Advanced Artificial Intelligence Platform"}],"output":[{"role":"assistant","content":"Technology"}],"finish_reason":"stop","model":"gpt-4o-mini-2024-07-18","usage":{"total_tokens":120,"completion_tokens":2,"prompt_tokens":118,"cached_tokens":0},"error":null,"temperature":0,"max_completion_tokens":256,"top_p":1,"seed":42}}
{"object":"eval.run.output_item","id":"outputitem_evalrun_fx_news_1_1","created_at":1789000111,"run_id":"evalrun_fx_news_1","eval_id":"eval_fx_news_topics","status":"pass","datasource_item_id":1,"datasource_item":{"input":"Central Bank Increases Interest Rates Amid Inflation Concerns","ground_truth":"Markets"},"results":[{"name":"Exact topic match","passed":true,"score":1,"type":"string_check","sample":null},{"name":"Topic mentioned (any case)","passed":true,"score":1,"type":"string_check","sample":null}],"sample":{"input":[{"role":"developer","content":"Categorize a given news headline into one of the following topics: Technology, Markets, World, Business, or Sports.\\n\\n# Output Format\\n\\nRespond with the chosen category as a single word."},{"role":"user","content":"Central Bank Increases Interest Rates Amid Inflation Concerns"}],"output":[{"role":"assistant","content":"Markets"}],"finish_reason":"stop","model":"gpt-4o-mini-2024-07-18","usage":{"total_tokens":120,"completion_tokens":2,"prompt_tokens":118,"cached_tokens":0},"error":null,"temperature":0,"max_completion_tokens":256,"top_p":1,"seed":42}}
{"object":"eval.run.output_item","id":"outputitem_evalrun_fx_news_1_2","created_at":1789000112,"run_id":"evalrun_fx_news_1","eval_id":"eval_fx_news_topics","status":"pass","datasource_item_id":2,"datasource_item":{"input":"International Summit Addresses Climate Change Strategies","ground_truth":"World"},"results":[{"name":"Exact topic match","passed":true,"score":1,"type":"string_check","sample":null},{"name":"Topic mentioned (any case)","passed":true,"score":1,"type":"string_check","sample":null}],"sample":{"input":[{"role":"developer","content":"Categorize a given news headline into one of the following topics: Technology, Markets, World, Business, or Sports.\\n\\n# Output Format\\n\\nRespond with the chosen category as a single word."},{"role":"user","content":"International Summit Addresses Climate Change Strategies"}],"output":[{"role":"assistant","content":"World"}],"finish_reason":"stop","model":"gpt-4o-mini-2024-07-18","usage":{"total_tokens":120,"completion_tokens":2,"prompt_tokens":118,"cached_tokens":0},"error":null,"temperature":0,"max_completion_tokens":256,"top_p":1,"seed":42}}
{"object":"eval.run.output_item","id":"outputitem_evalrun_fx_news_1_3","created_at":1789000113,"run_id":"evalrun_fx_news_1","eval_id":"eval_fx_news_topics","status":"pass","datasource_item_id":3,"datasource_item":{"input":"Major Retailer Reports Record-Breaking Holiday Sales","ground_truth":"Business"},"results":[{"name":"Exact topic match","passed":true,"score":1,"type":"string_check","sample":null},{"name":"Topic mentioned (any case)","passed":true,"score":1,"type":"string_check","sample":null}],"sample":{"input":[{"role":"developer","content":"Categorize a given news headline into one of the following topics: Technology, Markets, World, Business, or Sports.\\n\\n# Output Format\\n\\nRespond with the chosen category as a single word."},{"role":"user","content":"Major Retailer Reports Record-Breaking Holiday Sales"}],"output":[{"role":"assistant","content":"Business"}],"finish_reason":"stop","model":"gpt-4o-mini-2024-07-18","usage":{"total_tokens":120,"completion_tokens":2,"prompt_tokens":118,"cached_tokens":0},"error":null,"temperature":0,"max_completion_tokens":256,"top_p":1,"seed":42}}
{"object":"eval.run.output_item","id":"outputitem_evalrun_fx_news_1_4","created_at":1789000114,"run_id":"evalrun_fx_news_1","eval_id":"eval_fx_news_topics","status":"fail","datasource_item_id":4,"datasource_item":{"input":"National Team Qualifies for World Championship Finals","ground_truth":"Sports"},"results":[{"name":"Exact topic match","passed":false,"score":0,"type":"string_check","sample":null},{"name":"Topic mentioned (any case)","passed":false,"score":0,"type":"string_check","sample":null}],"sample":{"input":[{"role":"developer","content":"Categorize a given news headline into one of the following topics: Technology, Markets, World, Business, or Sports.\\n\\n# Output Format\\n\\nRespond with the chosen category as a single word."},{"role":"user","content":"National Team Qualifies for World Championship Finals"}],"output":[{"role":"assistant","content":"World"}],"finish_reason":"stop","model":"gpt-4o-mini-2024-07-18","usage":{"total_tokens":120,"completion_tokens":2,"prompt_tokens":118,"cached_tokens":0},"error":null,"temperature":0,"max_completion_tokens":256,"top_p":1,"seed":42}}
{"object":"eval.run.output_item","id":"outputitem_evalrun_fx_news_1_5","created_at":1789000115,"run_id":"evalrun_fx_news_1","eval_id":"eval_fx_news_topics","status":"pass","datasource_item_id":5,"datasource_item":{"input":"Stock Markets Rally After Positive Economic Data Released","ground_truth":"Markets"},"results":[{"name":"Exact topic match","passed":true,"score":1,"type":"string_check","sample":null},{"name":"Topic mentioned (any case)","passed":true,"score":1,"type":"string_check","sample":null}],"sample":{"input":[{"role":"developer","content":"Categorize a given news headline into one of the following topics: Technology, Markets, World, Business, or Sports.\\n\\n# Output Format\\n\\nRespond with the chosen category as a single word."},{"role":"user","content":"Stock Markets Rally After Positive Economic Data Released"}],"output":[{"role":"assistant","content":"Markets"}],"finish_reason":"stop","model":"gpt-4o-mini-2024-07-18","usage":{"total_tokens":120,"completion_tokens":2,"prompt_tokens":118,"cached_tokens":0},"error":null,"temperature":0,"max_completion_tokens":256,"top_p":1,"seed":42}}
{"object":"eval.run.output_item","id":"outputitem_evalrun_fx_news_1_6","created_at":1789000116,"run_id":"evalrun_fx_news_1","eval_id":"eval_fx_news_topics","status":"pass","datasource_item_id":6,"datasource_item":{"input":"Global Manufacturer Announces Merger with Competitor","ground_truth":"Business"},"results":[{"name":"Exact topic match","passed":true,"score":1,"type":"string_check","sample":null},{"name":"Topic mentioned (any case)","passed":true,"score":1,"type":"string_check","sample":null}],"sample":{"input":[{"role":"developer","content":"Categorize a given news headline into one of the following topics: Technology, Markets, World, Business, or Sports.\\n\\n# Output Format\\n\\nRespond with the chosen category as a single word."},{"role":"user","content":"Global Manufacturer Announces Merger with Competitor"}],"output":[{"role":"assistant","content":"Business"}],"finish_reason":"stop","model":"gpt-4o-mini-2024-07-18","usage":{"total_tokens":120,"completion_tokens":2,"prompt_tokens":118,"cached_tokens":0},"error":null,"temperature":0,"max_completion_tokens":256,"top_p":1,"seed":42}}
{"object":"eval.run.output_item","id":"outputitem_evalrun_fx_news_1_7","created_at":1789000117,"run_id":"evalrun_fx_news_1","eval_id":"eval_fx_news_topics","status":"pass","datasource_item_id":7,"datasource_item":{"input":"Breakthrough in Renewable Energy Technology Unveiled","ground_truth":"Technology"},"results":[{"name":"Exact topic match","passed":true,"score":1,"type":"string_check","sample":null},{"name":"Topic mentioned (any case)","passed":true,"score":1,"type":"string_check","sample":null}],"sample":{"input":[{"role":"developer","content":"Categorize a given news headline into one of the following topics: Technology, Markets, World, Business, or Sports.\\n\\n# Output Format\\n\\nRespond with the chosen category as a single word."},{"role":"user","content":"Breakthrough in Renewable Energy Technology Unveiled"}],"output":[{"role":"assistant","content":"Technology"}],"finish_reason":"stop","model":"gpt-4o-mini-2024-07-18","usage":{"total_tokens":120,"completion_tokens":2,"prompt_tokens":118,"cached_tokens":0},"error":null,"temperature":0,"max_completion_tokens":256,"top_p":1,"seed":42}}
{"object":"eval.run.output_item","id":"outputitem_evalrun_fx_news_1_8","created_at":1789000118,"run_id":"evalrun_fx_news_1","eval_id":"eval_fx_news_topics","status":"pass","datasource_item_id":8,"datasource_item":{"input":"World Leaders Sign Historic Climate Agreement","ground_truth":"World"},"results":[{"name":"Exact topic match","passed":true,"score":1,"type":"string_check","sample":null},{"name":"Topic mentioned (any case)","passed":true,"score":1,"type":"string_check","sample":null}],"sample":{"input":[{"role":"developer","content":"Categorize a given news headline into one of the following topics: Technology, Markets, World, Business, or Sports.\\n\\n# Output Format\\n\\nRespond with the chosen category as a single word."},{"role":"user","content":"World Leaders Sign Historic Climate Agreement"}],"output":[{"role":"assistant","content":"World"}],"finish_reason":"stop","model":"gpt-4o-mini-2024-07-18","usage":{"total_tokens":120,"completion_tokens":2,"prompt_tokens":118,"cached_tokens":0},"error":null,"temperature":0,"max_completion_tokens":256,"top_p":1,"seed":42}}
{"object":"eval.run.output_item","id":"outputitem_evalrun_fx_news_1_9","created_at":1789000119,"run_id":"evalrun_fx_news_1","eval_id":"eval_fx_news_topics","status":"fail","datasource_item_id":9,"datasource_item":{"input":"Professional Athlete Sets New Record in Championship Event","ground_truth":"Sports"},"results":[{"name":"Exact topic match","passed":false,"score":0,"type":"string_check","sample":null},{"name":"Topic mentioned (any case)","passed":false,"score":0,"type":"string_check","sample":null}],"sample":{"input":[{"role":"developer","content":"Categorize a given news headline into one of the following topics: Technology, Markets, World, Business, or Sports.\\n\\n# Output Format\\n\\nRespond with the chosen category as a single word."},{"role":"user","content":"Professional Athlete Sets New Record in Championship Event"}],"output":[{"role":"assistant","content":"World"}],"finish_reason":"stop","model":"gpt-4o-mini-2024-07-18","usage":{"total_tokens":120,"completion_tokens":2,"prompt_tokens":118,"cached_tokens":0},"error":null,"temperature":0,"max_completion_tokens":256,"top_p":1,"seed":42}}
`,n=`{"object":"eval.run.output_item","id":"outputitem_evalrun_fx_news_2_0","created_at":1789005010,"run_id":"evalrun_fx_news_2","eval_id":"eval_fx_news_topics","status":"pass","datasource_item_id":0,"datasource_item":{"input":"Tech Company Launches Advanced Artificial Intelligence Platform","ground_truth":"Technology"},"results":[{"name":"Exact topic match","passed":true,"score":1,"type":"string_check","sample":null},{"name":"Topic mentioned (any case)","passed":true,"score":1,"type":"string_check","sample":null}],"sample":{"input":[{"role":"developer","content":"Categorize a given news headline into one of the following topics: Technology, Markets, World, Business, or Sports.\\n\\n# Output Format\\n\\nRespond with the chosen category as a single word."},{"role":"user","content":"Tech Company Launches Advanced Artificial Intelligence Platform"}],"output":[{"role":"assistant","content":"Technology"}],"finish_reason":"stop","model":"gpt-5.6-terra","usage":{"total_tokens":120,"completion_tokens":2,"prompt_tokens":118,"cached_tokens":0},"error":null,"temperature":0,"max_completion_tokens":256,"top_p":1,"seed":42}}
{"object":"eval.run.output_item","id":"outputitem_evalrun_fx_news_2_1","created_at":1789005011,"run_id":"evalrun_fx_news_2","eval_id":"eval_fx_news_topics","status":"pass","datasource_item_id":1,"datasource_item":{"input":"Central Bank Increases Interest Rates Amid Inflation Concerns","ground_truth":"Markets"},"results":[{"name":"Exact topic match","passed":true,"score":1,"type":"string_check","sample":null},{"name":"Topic mentioned (any case)","passed":true,"score":1,"type":"string_check","sample":null}],"sample":{"input":[{"role":"developer","content":"Categorize a given news headline into one of the following topics: Technology, Markets, World, Business, or Sports.\\n\\n# Output Format\\n\\nRespond with the chosen category as a single word."},{"role":"user","content":"Central Bank Increases Interest Rates Amid Inflation Concerns"}],"output":[{"role":"assistant","content":"Markets"}],"finish_reason":"stop","model":"gpt-5.6-terra","usage":{"total_tokens":120,"completion_tokens":2,"prompt_tokens":118,"cached_tokens":0},"error":null,"temperature":0,"max_completion_tokens":256,"top_p":1,"seed":42}}
{"object":"eval.run.output_item","id":"outputitem_evalrun_fx_news_2_2","created_at":1789005012,"run_id":"evalrun_fx_news_2","eval_id":"eval_fx_news_topics","status":"pass","datasource_item_id":2,"datasource_item":{"input":"International Summit Addresses Climate Change Strategies","ground_truth":"World"},"results":[{"name":"Exact topic match","passed":true,"score":1,"type":"string_check","sample":null},{"name":"Topic mentioned (any case)","passed":true,"score":1,"type":"string_check","sample":null}],"sample":{"input":[{"role":"developer","content":"Categorize a given news headline into one of the following topics: Technology, Markets, World, Business, or Sports.\\n\\n# Output Format\\n\\nRespond with the chosen category as a single word."},{"role":"user","content":"International Summit Addresses Climate Change Strategies"}],"output":[{"role":"assistant","content":"World"}],"finish_reason":"stop","model":"gpt-5.6-terra","usage":{"total_tokens":120,"completion_tokens":2,"prompt_tokens":118,"cached_tokens":0},"error":null,"temperature":0,"max_completion_tokens":256,"top_p":1,"seed":42}}
{"object":"eval.run.output_item","id":"outputitem_evalrun_fx_news_2_3","created_at":1789005013,"run_id":"evalrun_fx_news_2","eval_id":"eval_fx_news_topics","status":"pass","datasource_item_id":3,"datasource_item":{"input":"Major Retailer Reports Record-Breaking Holiday Sales","ground_truth":"Business"},"results":[{"name":"Exact topic match","passed":true,"score":1,"type":"string_check","sample":null},{"name":"Topic mentioned (any case)","passed":true,"score":1,"type":"string_check","sample":null}],"sample":{"input":[{"role":"developer","content":"Categorize a given news headline into one of the following topics: Technology, Markets, World, Business, or Sports.\\n\\n# Output Format\\n\\nRespond with the chosen category as a single word."},{"role":"user","content":"Major Retailer Reports Record-Breaking Holiday Sales"}],"output":[{"role":"assistant","content":"Business"}],"finish_reason":"stop","model":"gpt-5.6-terra","usage":{"total_tokens":120,"completion_tokens":2,"prompt_tokens":118,"cached_tokens":0},"error":null,"temperature":0,"max_completion_tokens":256,"top_p":1,"seed":42}}
{"object":"eval.run.output_item","id":"outputitem_evalrun_fx_news_2_4","created_at":1789005014,"run_id":"evalrun_fx_news_2","eval_id":"eval_fx_news_topics","status":"pass","datasource_item_id":4,"datasource_item":{"input":"National Team Qualifies for World Championship Finals","ground_truth":"Sports"},"results":[{"name":"Exact topic match","passed":true,"score":1,"type":"string_check","sample":null},{"name":"Topic mentioned (any case)","passed":true,"score":1,"type":"string_check","sample":null}],"sample":{"input":[{"role":"developer","content":"Categorize a given news headline into one of the following topics: Technology, Markets, World, Business, or Sports.\\n\\n# Output Format\\n\\nRespond with the chosen category as a single word."},{"role":"user","content":"National Team Qualifies for World Championship Finals"}],"output":[{"role":"assistant","content":"Sports"}],"finish_reason":"stop","model":"gpt-5.6-terra","usage":{"total_tokens":120,"completion_tokens":2,"prompt_tokens":118,"cached_tokens":0},"error":null,"temperature":0,"max_completion_tokens":256,"top_p":1,"seed":42}}
{"object":"eval.run.output_item","id":"outputitem_evalrun_fx_news_2_5","created_at":1789005015,"run_id":"evalrun_fx_news_2","eval_id":"eval_fx_news_topics","status":"pass","datasource_item_id":5,"datasource_item":{"input":"Stock Markets Rally After Positive Economic Data Released","ground_truth":"Markets"},"results":[{"name":"Exact topic match","passed":true,"score":1,"type":"string_check","sample":null},{"name":"Topic mentioned (any case)","passed":true,"score":1,"type":"string_check","sample":null}],"sample":{"input":[{"role":"developer","content":"Categorize a given news headline into one of the following topics: Technology, Markets, World, Business, or Sports.\\n\\n# Output Format\\n\\nRespond with the chosen category as a single word."},{"role":"user","content":"Stock Markets Rally After Positive Economic Data Released"}],"output":[{"role":"assistant","content":"Markets"}],"finish_reason":"stop","model":"gpt-5.6-terra","usage":{"total_tokens":120,"completion_tokens":2,"prompt_tokens":118,"cached_tokens":0},"error":null,"temperature":0,"max_completion_tokens":256,"top_p":1,"seed":42}}
{"object":"eval.run.output_item","id":"outputitem_evalrun_fx_news_2_6","created_at":1789005016,"run_id":"evalrun_fx_news_2","eval_id":"eval_fx_news_topics","status":"pass","datasource_item_id":6,"datasource_item":{"input":"Global Manufacturer Announces Merger with Competitor","ground_truth":"Business"},"results":[{"name":"Exact topic match","passed":true,"score":1,"type":"string_check","sample":null},{"name":"Topic mentioned (any case)","passed":true,"score":1,"type":"string_check","sample":null}],"sample":{"input":[{"role":"developer","content":"Categorize a given news headline into one of the following topics: Technology, Markets, World, Business, or Sports.\\n\\n# Output Format\\n\\nRespond with the chosen category as a single word."},{"role":"user","content":"Global Manufacturer Announces Merger with Competitor"}],"output":[{"role":"assistant","content":"Business"}],"finish_reason":"stop","model":"gpt-5.6-terra","usage":{"total_tokens":120,"completion_tokens":2,"prompt_tokens":118,"cached_tokens":0},"error":null,"temperature":0,"max_completion_tokens":256,"top_p":1,"seed":42}}
{"object":"eval.run.output_item","id":"outputitem_evalrun_fx_news_2_7","created_at":1789005017,"run_id":"evalrun_fx_news_2","eval_id":"eval_fx_news_topics","status":"pass","datasource_item_id":7,"datasource_item":{"input":"Breakthrough in Renewable Energy Technology Unveiled","ground_truth":"Technology"},"results":[{"name":"Exact topic match","passed":true,"score":1,"type":"string_check","sample":null},{"name":"Topic mentioned (any case)","passed":true,"score":1,"type":"string_check","sample":null}],"sample":{"input":[{"role":"developer","content":"Categorize a given news headline into one of the following topics: Technology, Markets, World, Business, or Sports.\\n\\n# Output Format\\n\\nRespond with the chosen category as a single word."},{"role":"user","content":"Breakthrough in Renewable Energy Technology Unveiled"}],"output":[{"role":"assistant","content":"Technology"}],"finish_reason":"stop","model":"gpt-5.6-terra","usage":{"total_tokens":120,"completion_tokens":2,"prompt_tokens":118,"cached_tokens":0},"error":null,"temperature":0,"max_completion_tokens":256,"top_p":1,"seed":42}}
{"object":"eval.run.output_item","id":"outputitem_evalrun_fx_news_2_8","created_at":1789005018,"run_id":"evalrun_fx_news_2","eval_id":"eval_fx_news_topics","status":"pass","datasource_item_id":8,"datasource_item":{"input":"World Leaders Sign Historic Climate Agreement","ground_truth":"World"},"results":[{"name":"Exact topic match","passed":true,"score":1,"type":"string_check","sample":null},{"name":"Topic mentioned (any case)","passed":true,"score":1,"type":"string_check","sample":null}],"sample":{"input":[{"role":"developer","content":"Categorize a given news headline into one of the following topics: Technology, Markets, World, Business, or Sports.\\n\\n# Output Format\\n\\nRespond with the chosen category as a single word."},{"role":"user","content":"World Leaders Sign Historic Climate Agreement"}],"output":[{"role":"assistant","content":"World"}],"finish_reason":"stop","model":"gpt-5.6-terra","usage":{"total_tokens":120,"completion_tokens":2,"prompt_tokens":118,"cached_tokens":0},"error":null,"temperature":0,"max_completion_tokens":256,"top_p":1,"seed":42}}
{"object":"eval.run.output_item","id":"outputitem_evalrun_fx_news_2_9","created_at":1789005019,"run_id":"evalrun_fx_news_2","eval_id":"eval_fx_news_topics","status":"fail","datasource_item_id":9,"datasource_item":{"input":"Professional Athlete Sets New Record in Championship Event","ground_truth":"Sports"},"results":[{"name":"Exact topic match","passed":false,"score":0,"type":"string_check","sample":null},{"name":"Topic mentioned (any case)","passed":false,"score":0,"type":"string_check","sample":null}],"sample":{"input":[{"role":"developer","content":"Categorize a given news headline into one of the following topics: Technology, Markets, World, Business, or Sports.\\n\\n# Output Format\\n\\nRespond with the chosen category as a single word."},{"role":"user","content":"Professional Athlete Sets New Record in Championship Event"}],"output":[{"role":"assistant","content":"World"}],"finish_reason":"stop","model":"gpt-5.6-terra","usage":{"total_tokens":120,"completion_tokens":2,"prompt_tokens":118,"cached_tokens":0},"error":null,"temperature":0,"max_completion_tokens":256,"top_p":1,"seed":42}}
`,r=`{
  "object": "list",
  "data": [
    {
      "object": "eval.run",
      "id": "evalrun_fx_news_1",
      "eval_id": "eval_fx_news_topics",
      "status": "completed",
      "model": "gpt-4o-mini-2024-07-18",
      "name": "gpt-4o-mini-2024-07-18",
      "created_at": 1789000100,
      "report_url": "https://platform.openai.com/evaluations/eval_fx_news_topics?run_id=evalrun_fx_news_1",
      "result_counts": {
        "total": 10,
        "errored": 0,
        "passed": 8,
        "failed": 2
      },
      "per_model_usage": null,
      "per_testing_criteria_results": [
        {
          "testing_criteria": "Exact topic match",
          "passed": 8,
          "failed": 2
        }
      ],
      "data_source": {
        "type": "completions",
        "source": {
          "type": "file_content",
          "content": [
            {
              "item": {
                "input": "Tech Company Launches Advanced Artificial Intelligence Platform",
                "ground_truth": "Technology"
              }
            },
            {
              "item": {
                "input": "Central Bank Increases Interest Rates Amid Inflation Concerns",
                "ground_truth": "Markets"
              }
            },
            {
              "item": {
                "input": "International Summit Addresses Climate Change Strategies",
                "ground_truth": "World"
              }
            },
            {
              "item": {
                "input": "Major Retailer Reports Record-Breaking Holiday Sales",
                "ground_truth": "Business"
              }
            },
            {
              "item": {
                "input": "National Team Qualifies for World Championship Finals",
                "ground_truth": "Sports"
              }
            },
            {
              "item": {
                "input": "Stock Markets Rally After Positive Economic Data Released",
                "ground_truth": "Markets"
              }
            },
            {
              "item": {
                "input": "Global Manufacturer Announces Merger with Competitor",
                "ground_truth": "Business"
              }
            },
            {
              "item": {
                "input": "Breakthrough in Renewable Energy Technology Unveiled",
                "ground_truth": "Technology"
              }
            },
            {
              "item": {
                "input": "World Leaders Sign Historic Climate Agreement",
                "ground_truth": "World"
              }
            },
            {
              "item": {
                "input": "Professional Athlete Sets New Record in Championship Event",
                "ground_truth": "Sports"
              }
            }
          ]
        },
        "input_messages": {
          "type": "template",
          "template": [
            {
              "type": "message",
              "role": "developer",
              "content": {
                "type": "input_text",
                "text": "Categorize a given news headline into one of the following topics: Technology, Markets, World, Business, or Sports.\\n\\n# Output Format\\n\\nRespond with the chosen category as a single word."
              }
            },
            {
              "type": "message",
              "role": "user",
              "content": {
                "type": "input_text",
                "text": "{{item.input}}"
              }
            }
          ]
        },
        "model": "gpt-4o-mini-2024-07-18",
        "sampling_params": {
          "temperature": 0,
          "max_completions_tokens": 256,
          "seed": 42
        }
      },
      "error": null,
      "metadata": {}
    },
    {
      "object": "eval.run",
      "id": "evalrun_fx_news_2",
      "eval_id": "eval_fx_news_topics",
      "status": "completed",
      "model": "gpt-5.6-terra",
      "name": "gpt-5.6-terra",
      "created_at": 1789005000,
      "report_url": "https://platform.openai.com/evaluations/eval_fx_news_topics?run_id=evalrun_fx_news_2",
      "result_counts": {
        "total": 10,
        "errored": 0,
        "passed": 9,
        "failed": 1
      },
      "per_model_usage": null,
      "per_testing_criteria_results": [
        {
          "testing_criteria": "Exact topic match",
          "passed": 9,
          "failed": 1
        }
      ],
      "data_source": {
        "type": "completions",
        "source": {
          "type": "file_content",
          "content": [
            {
              "item": {
                "input": "Tech Company Launches Advanced Artificial Intelligence Platform",
                "ground_truth": "Technology"
              }
            },
            {
              "item": {
                "input": "Central Bank Increases Interest Rates Amid Inflation Concerns",
                "ground_truth": "Markets"
              }
            },
            {
              "item": {
                "input": "International Summit Addresses Climate Change Strategies",
                "ground_truth": "World"
              }
            },
            {
              "item": {
                "input": "Major Retailer Reports Record-Breaking Holiday Sales",
                "ground_truth": "Business"
              }
            },
            {
              "item": {
                "input": "National Team Qualifies for World Championship Finals",
                "ground_truth": "Sports"
              }
            },
            {
              "item": {
                "input": "Stock Markets Rally After Positive Economic Data Released",
                "ground_truth": "Markets"
              }
            },
            {
              "item": {
                "input": "Global Manufacturer Announces Merger with Competitor",
                "ground_truth": "Business"
              }
            },
            {
              "item": {
                "input": "Breakthrough in Renewable Energy Technology Unveiled",
                "ground_truth": "Technology"
              }
            },
            {
              "item": {
                "input": "World Leaders Sign Historic Climate Agreement",
                "ground_truth": "World"
              }
            },
            {
              "item": {
                "input": "Professional Athlete Sets New Record in Championship Event",
                "ground_truth": "Sports"
              }
            }
          ]
        },
        "input_messages": {
          "type": "template",
          "template": [
            {
              "type": "message",
              "role": "developer",
              "content": {
                "type": "input_text",
                "text": "Categorize a given news headline into one of the following topics: Technology, Markets, World, Business, or Sports.\\n\\n# Output Format\\n\\nRespond with the chosen category as a single word."
              }
            },
            {
              "type": "message",
              "role": "user",
              "content": {
                "type": "input_text",
                "text": "{{item.input}}"
              }
            }
          ]
        },
        "model": "gpt-5.6-terra",
        "sampling_params": {
          "temperature": 0,
          "max_completions_tokens": 256,
          "seed": 42
        }
      },
      "error": null,
      "metadata": {}
    }
  ],
  "first_id": "evalrun_fx_news_1",
  "last_id": "evalrun_fx_news_2",
  "has_more": false
}
`,i=`{
  "object": "eval",
  "id": "eval_fx_precomputed",
  "name": "Pre-computed summary checks",
  "created_at": 1789000400,
  "data_source_config": {
    "type": "custom",
    "schema": {
      "type": "object",
      "properties": {
        "item": {
          "type": "object"
        },
        "sample": {
          "type": "object"
        }
      },
      "required": [
        "item",
        "sample"
      ]
    }
  },
  "testing_criteria": [
    {
      "type": "string_check",
      "name": "Mentions keyword",
      "input": "{{ sample.output_text }}",
      "operation": "like",
      "reference": "{{ item.keyword }}"
    },
    {
      "type": "string_check",
      "name": "Reference mentions summary keyword (reversed)",
      "input": "{{ item.fact }}",
      "operation": "ilike",
      "reference": "{{ item.keyword }}"
    },
    {
      "type": "text_similarity",
      "name": "BLEU vs fact",
      "input": "{{ sample.output_text }}",
      "reference": "{{ item.fact }}",
      "evaluation_metric": "bleu",
      "pass_threshold": 0.2
    },
    {
      "type": "multi",
      "name": "Weighted check",
      "pass_threshold": 0.7,
      "calculate_output": "0.5 * kw + 0.5 * sim",
      "graders": {
        "kw": {
          "type": "string_check",
          "name": "kw",
          "input": "{{ sample.output_text }}",
          "operation": "ilike",
          "reference": "{{ item.keyword }}"
        },
        "sim": {
          "type": "text_similarity",
          "name": "sim",
          "input": "{{ sample.output_text }}",
          "reference": "{{ item.fact }}",
          "evaluation_metric": "fuzzy_match",
          "pass_threshold": 0.5
        }
      }
    }
  ],
  "metadata": {}
}
`,a=`{"object":"eval.run.output_item","id":"outputitem_pre_0","created_at":1789000510,"run_id":"evalrun_fx_pre_1","eval_id":"eval_fx_precomputed","status":"pass","datasource_item_id":0,"datasource_item":{"fact":"Refunds are processed within 5 business days.","keyword":"refund","sample":{"output_text":"Refunds take about five business days to process."}},"results":[{"name":"Mentions keyword","passed":true,"score":1,"type":"string_check","sample":null},{"name":"Reference mentions summary keyword (reversed)","passed":true,"score":1,"type":"string_check","sample":null},{"name":"BLEU vs fact","passed":true,"score":1,"type":"text_similarity","sample":null},{"name":"Weighted check","passed":true,"score":1,"type":"multi","sample":null}],"sample":{"input":[],"output":[{"role":"assistant","content":"Refunds take about five business days to process."}],"finish_reason":"stop","model":"n/a","usage":{"total_tokens":0,"completion_tokens":0,"prompt_tokens":0,"cached_tokens":0},"error":null}}
{"object":"eval.run.output_item","id":"outputitem_pre_1","created_at":1789000511,"run_id":"evalrun_fx_pre_1","eval_id":"eval_fx_precomputed","status":"pass","datasource_item_id":1,"datasource_item":{"fact":"The Safari export bug is fixed in release 4.2.","keyword":"Safari","sample":{"output_text":"A Safari export bug was fixed in 4.2."}},"results":[{"name":"Mentions keyword","passed":true,"score":1,"type":"string_check","sample":null},{"name":"Reference mentions summary keyword (reversed)","passed":true,"score":1,"type":"string_check","sample":null},{"name":"BLEU vs fact","passed":true,"score":1,"type":"text_similarity","sample":null},{"name":"Weighted check","passed":true,"score":1,"type":"multi","sample":null}],"sample":{"input":[],"output":[{"role":"assistant","content":"A Safari export bug was fixed in 4.2."}],"finish_reason":"stop","model":"n/a","usage":{"total_tokens":0,"completion_tokens":0,"prompt_tokens":0,"cached_tokens":0},"error":null}}
{"object":"eval.run.output_item","id":"outputitem_pre_2","created_at":1789000512,"run_id":"evalrun_fx_pre_1","eval_id":"eval_fx_precomputed","status":"pass","datasource_item_id":2,"datasource_item":{"fact":"SSO is available on the Business plan.","keyword":"SSO","sample":{"output_text":"Single sign-on comes with the Business plan."}},"results":[{"name":"Mentions keyword","passed":true,"score":1,"type":"string_check","sample":null},{"name":"Reference mentions summary keyword (reversed)","passed":true,"score":1,"type":"string_check","sample":null},{"name":"BLEU vs fact","passed":true,"score":1,"type":"text_similarity","sample":null},{"name":"Weighted check","passed":true,"score":1,"type":"multi","sample":null}],"sample":{"input":[],"output":[{"role":"assistant","content":"Single sign-on comes with the Business plan."}],"finish_reason":"stop","model":"n/a","usage":{"total_tokens":0,"completion_tokens":0,"prompt_tokens":0,"cached_tokens":0},"error":null}}
{"object":"eval.run.output_item","id":"outputitem_pre_3","created_at":1789000513,"run_id":"evalrun_fx_pre_1","eval_id":"eval_fx_precomputed","status":"fail","datasource_item_id":3,"datasource_item":{"fact":"Drafts are kept for 30 days.","keyword":"30 days","sample":{"output_text":"We keep drafts for a month."}},"results":[{"name":"Mentions keyword","passed":false,"score":0,"type":"string_check","sample":null},{"name":"Reference mentions summary keyword (reversed)","passed":false,"score":0,"type":"string_check","sample":null},{"name":"BLEU vs fact","passed":false,"score":0,"type":"text_similarity","sample":null},{"name":"Weighted check","passed":false,"score":0,"type":"multi","sample":null}],"sample":{"input":[],"output":[{"role":"assistant","content":"We keep drafts for a month."}],"finish_reason":"stop","model":"n/a","usage":{"total_tokens":0,"completion_tokens":0,"prompt_tokens":0,"cached_tokens":0},"error":null}}
{"object":"eval.run.output_item","id":"outputitem_pre_4","created_at":1789000514,"run_id":"evalrun_fx_pre_1","eval_id":"eval_fx_precomputed","status":"fail","datasource_item_id":4,"datasource_item":{"fact":"Plan changes are prorated.","keyword":"prorat","sample":{"output_text":"Plan changes are prorated automatically."}},"results":[{"name":"Mentions keyword","passed":false,"score":0,"type":"string_check","sample":null},{"name":"Reference mentions summary keyword (reversed)","passed":false,"score":0,"type":"string_check","sample":null},{"name":"BLEU vs fact","passed":false,"score":0,"type":"text_similarity","sample":null},{"name":"Weighted check","passed":false,"score":0,"type":"multi","sample":null}],"sample":{"input":[],"output":[{"role":"assistant","content":"Plan changes are prorated automatically."}],"finish_reason":"stop","model":"n/a","usage":{"total_tokens":0,"completion_tokens":0,"prompt_tokens":0,"cached_tokens":0},"error":null}}
`,o=`{
  "object": "list",
  "data": [
    {
      "object": "eval.run",
      "id": "evalrun_fx_pre_1",
      "eval_id": "eval_fx_precomputed",
      "status": "completed",
      "model": null,
      "name": "precomputed",
      "created_at": 1789000500,
      "result_counts": {
        "total": 5,
        "errored": 0,
        "passed": 3,
        "failed": 2
      },
      "data_source": {
        "type": "jsonl",
        "source": {
          "type": "file_content",
          "content": [
            {
              "item": {
                "fact": "Refunds are processed within 5 business days.",
                "keyword": "refund"
              },
              "sample": {
                "output_text": "Refunds take about five business days to process."
              }
            },
            {
              "item": {
                "fact": "The Safari export bug is fixed in release 4.2.",
                "keyword": "Safari"
              },
              "sample": {
                "output_text": "A Safari export bug was fixed in 4.2."
              }
            },
            {
              "item": {
                "fact": "SSO is available on the Business plan.",
                "keyword": "SSO"
              },
              "sample": {
                "output_text": "Single sign-on comes with the Business plan."
              }
            },
            {
              "item": {
                "fact": "Drafts are kept for 30 days.",
                "keyword": "30 days"
              },
              "sample": {
                "output_text": "We keep drafts for a month."
              }
            },
            {
              "item": {
                "fact": "Plan changes are prorated.",
                "keyword": "prorat"
              },
              "sample": {
                "output_text": "Plan changes are prorated automatically."
              }
            }
          ]
        }
      },
      "error": null,
      "metadata": {}
    }
  ],
  "has_more": false
}
`,s=`{
  "object": "eval",
  "id": "eval_fx_push_summaries",
  "name": "Push notification summaries",
  "created_at": 1789000600,
  "data_source_config": {
    "type": "stored_completions",
    "metadata": {
      "usecase": "push_notifications_summarizer"
    },
    "schema": {
      "type": "object",
      "properties": {
        "item": {
          "type": "object"
        },
        "sample": {
          "type": "object"
        }
      },
      "required": [
        "item",
        "sample"
      ]
    }
  },
  "testing_criteria": [
    {
      "type": "label_model",
      "name": "Push Notification Summary Grader",
      "id": "grader-fx-1",
      "model": "o3-mini-2025-01-31",
      "labels": [
        "correct",
        "incorrect"
      ],
      "passing_labels": [
        "correct"
      ],
      "sampling_params": null,
      "input": [
        {
          "type": "message",
          "role": "developer",
          "content": {
            "type": "input_text",
            "text": "Label the following push notification summary as either correct or incorrect. A good summary is concise and snappy."
          }
        },
        {
          "type": "message",
          "role": "user",
          "content": {
            "type": "input_text",
            "text": "Push notifications: {{item.input}}\\nSummary: {{sample.output_text}}"
          }
        }
      ]
    }
  ],
  "metadata": {
    "description": "Synthetic fixture shaped after the API reference example"
  }
}
`,c=`{"object":"eval.run.output_item","id":"outputitem_push_0","created_at":1789000710,"run_id":"evalrun_fx_push_1","eval_id":"eval_fx_push_summaries","status":"pass","datasource_item_id":0,"datasource_item":{"input":"Alice: lunch at 12? Bob: sure, the usual place. Alice: great.","input_trajectory":[{"role":"user","content":"Alice: lunch at 12? Bob: sure, the usual place. Alice: great."}]},"results":[{"name":"Push Notification Summary Grader","passed":true,"score":1,"type":"label_model","sample":null}],"sample":{"input":[{"role":"user","content":"Alice: lunch at 12? Bob: sure, the usual place. Alice: great."}],"output":[{"role":"assistant","content":"Alice"}],"finish_reason":"stop","model":"gpt-4.1-mini-2025-04-14","usage":{"total_tokens":40,"completion_tokens":6,"prompt_tokens":34,"cached_tokens":0},"error":null}}
{"object":"eval.run.output_item","id":"outputitem_push_1","created_at":1789000711,"run_id":"evalrun_fx_push_1","eval_id":"eval_fx_push_summaries","status":"pass","datasource_item_id":1,"datasource_item":{"input":"Your package was delivered to the front desk at 3:42 PM.","input_trajectory":[{"role":"user","content":"Your package was delivered to the front desk at 3:42 PM."}]},"results":[{"name":"Push Notification Summary Grader","passed":true,"score":1,"type":"label_model","sample":null}],"sample":{"input":[{"role":"user","content":"Your package was delivered to the front desk at 3:42 PM."}],"output":[{"role":"assistant","content":"Your package was delivered to the front desk at 3"}],"finish_reason":"stop","model":"gpt-4.1-mini-2025-04-14","usage":{"total_tokens":40,"completion_tokens":6,"prompt_tokens":34,"cached_tokens":0},"error":null}}
{"object":"eval.run.output_item","id":"outputitem_push_2","created_at":1789000712,"run_id":"evalrun_fx_push_1","eval_id":"eval_fx_push_summaries","status":"pass","datasource_item_id":2,"datasource_item":{"input":"Server CPU above 90% for 10 minutes on api-3.","input_trajectory":[{"role":"user","content":"Server CPU above 90% for 10 minutes on api-3."}]},"results":[{"name":"Push Notification Summary Grader","passed":true,"score":1,"type":"label_model","sample":null}],"sample":{"input":[{"role":"user","content":"Server CPU above 90% for 10 minutes on api-3."}],"output":[{"role":"assistant","content":"Server CPU above 90% for 10 minutes on api-3"}],"finish_reason":"stop","model":"gpt-4.1-mini-2025-04-14","usage":{"total_tokens":40,"completion_tokens":6,"prompt_tokens":34,"cached_tokens":0},"error":null}}
{"object":"eval.run.output_item","id":"outputitem_push_3","created_at":1789000713,"run_id":"evalrun_fx_push_1","eval_id":"eval_fx_push_summaries","status":"fail","datasource_item_id":3,"datasource_item":{"input":"Reminder: dentist appointment tomorrow at 9:00.","input_trajectory":[{"role":"user","content":"Reminder: dentist appointment tomorrow at 9:00."}]},"results":[{"name":"Push Notification Summary Grader","passed":false,"score":0,"type":"label_model","sample":null}],"sample":{"input":[{"role":"user","content":"Reminder: dentist appointment tomorrow at 9:00."}],"output":[{"role":"assistant","content":"Reminder"}],"finish_reason":"stop","model":"gpt-4.1-mini-2025-04-14","usage":{"total_tokens":40,"completion_tokens":6,"prompt_tokens":34,"cached_tokens":0},"error":null}}
`,l=`{
  "object": "list",
  "data": [
    {
      "object": "eval.run",
      "id": "evalrun_fx_push_1",
      "eval_id": "eval_fx_push_summaries",
      "status": "completed",
      "model": "gpt-4.1-mini-2025-04-14",
      "name": "stored completions run",
      "created_at": 1789000700,
      "result_counts": {
        "total": 4,
        "errored": 0,
        "passed": 3,
        "failed": 1
      },
      "data_source": {
        "type": "completions",
        "source": {
          "type": "stored_completions",
          "created_after": 1788913600,
          "limit": 4,
          "model": "gpt-4.1-mini-2025-04-14"
        },
        "input_messages": {
          "type": "item_reference",
          "item_reference": "item.input_trajectory"
        },
        "model": "gpt-4.1-mini-2025-04-14",
        "sampling_params": {
          "temperature": 1
        }
      },
      "error": null,
      "metadata": {}
    }
  ],
  "has_more": false
}
`,u=`{"item":{"ticket":"My invoice shows two charges for November.","reference_answer":"I'm sorry about the duplicate charge. I've asked billing to refund the extra payment; you'll see it within 5 business days."}}
{"item":{"ticket":"How do I reset my password?","reference_answer":"You can reset your password from the sign-in page with the 'Forgot password' link. We'll email you a reset link."}}
{"item":{"ticket":"The export button does nothing in Safari.","reference_answer":"Thanks for reporting this. We've reproduced the Safari export issue and a fix is scheduled for next week's release."}}
{"item":{"ticket":"Can I change my plan mid-cycle?","reference_answer":"Yes. You can change plans at any time in Billing settings, and we'll prorate the difference."}}
{"item":{"ticket":"Do you support SSO?","reference_answer":"SSO via SAML is available on the Business plan. I can connect you with our team to set it up."}}
{"item":{"ticket":"Your app deleted my draft.","reference_answer":"I'm sorry you lost your draft. Drafts are kept for 30 days in Trash under Settings; I can restore it for you if you share the title."}}
`,d=`{
  "object": "eval",
  "id": "eval_fx_support_quality",
  "name": "Support reply quality",
  "created_at": 1789000200,
  "data_source_config": {
    "type": "custom",
    "schema": {
      "type": "object",
      "properties": {
        "item": {
          "type": "object",
          "properties": {
            "ticket": {
              "type": "string"
            },
            "reference_answer": {
              "type": "string"
            }
          },
          "required": [
            "ticket",
            "reference_answer"
          ]
        }
      },
      "required": [
        "item"
      ]
    }
  },
  "testing_criteria": [
    {
      "type": "text_similarity",
      "name": "Fuzzy match to reference",
      "input": "{{ sample.output_text }}",
      "reference": "{{ item.reference_answer }}",
      "evaluation_metric": "fuzzy_match",
      "pass_threshold": 0.6
    },
    {
      "type": "text_similarity",
      "name": "Embedding similarity",
      "input": "{{ sample.output_text }}",
      "reference": "{{ item.reference_answer }}",
      "evaluation_metric": "cosine",
      "pass_threshold": 0.8
    },
    {
      "type": "text_similarity",
      "name": "ROUGE-2",
      "input": "{{ sample.output_text }}",
      "reference": "{{ item.reference_answer }}",
      "evaluation_metric": "rouge_2",
      "pass_threshold": 0.3
    },
    {
      "type": "score_model",
      "name": "Helpfulness 0-10",
      "model": "gpt-4.1-2025-04-14",
      "range": [
        0,
        10
      ],
      "pass_threshold": 7,
      "sampling_params": {
        "temperature": 0,
        "top_p": 1
      },
      "input": [
        {
          "role": "system",
          "content": "You grade customer-support replies. Score 0-10 for helpfulness, accuracy and tone compared with the reference answer. 10 means it would satisfy the customer."
        },
        {
          "role": "user",
          "content": "Customer ticket: {{ item.ticket }}\\nReference answer: {{ item.reference_answer }}\\nReply to grade: {{ sample.output_text }}"
        }
      ]
    },
    {
      "type": "python",
      "name": "Length and keyword check",
      "pass_threshold": 0.7,
      "image_tag": "2025-05-08",
      "source": "from rapidfuzz import fuzz, utils\\n\\ndef grade(sample, item) -> float:\\n    out = sample[\\"output_text\\"]\\n    ref = item[\\"reference_answer\\"]\\n    score = fuzz.WRatio(out, ref, processor=utils.default_process) / 100.0\\n    if len(out) > 600:\\n        score *= 0.5\\n    return score\\n"
    }
  ],
  "metadata": {}
}
`,f=`{"object":"eval.run.output_item","id":"outputitem_evalrun_fx_support_1_0","created_at":1789000310,"run_id":"evalrun_fx_support_1","eval_id":"eval_fx_support_quality","status":"pass","datasource_item_id":0,"datasource_item":{"ticket":"My invoice shows two charges for November.","reference_answer":"I'm sorry about the duplicate charge. I've asked billing to refund the extra payment; you'll see it within 5 business days."},"results":[{"name":"Fuzzy match to reference","passed":true,"score":0.85,"type":"text_similarity","sample":null},{"name":"Embedding similarity","passed":true,"score":0.85,"type":"text_similarity","sample":null},{"name":"ROUGE-2","passed":true,"score":0.85,"type":"text_similarity","sample":null},{"name":"Helpfulness 0-10","passed":true,"score":0.85,"type":"score_model","sample":null},{"name":"Length and keyword check","passed":true,"score":0.85,"type":"python","sample":null}],"sample":{"input":[{"role":"developer","content":"Categorize a given news headline into one of the following topics: Technology, Markets, World, Business, or Sports.\\n\\n# Output Format\\n\\nRespond with the chosen category as a single word."},{"role":"user","content":""}],"output":[{"role":"assistant","content":"Sorry about the duplicate charge. I've asked billing to refund the extra payment; you'll see it within 5 business days."}],"finish_reason":"stop","model":"gpt-4.1-2025-04-14","usage":{"total_tokens":120,"completion_tokens":2,"prompt_tokens":118,"cached_tokens":0},"error":null,"temperature":0,"max_completion_tokens":256,"top_p":1,"seed":42}}
{"object":"eval.run.output_item","id":"outputitem_evalrun_fx_support_1_1","created_at":1789000311,"run_id":"evalrun_fx_support_1","eval_id":"eval_fx_support_quality","status":"pass","datasource_item_id":1,"datasource_item":{"ticket":"How do I reset my password?","reference_answer":"You can reset your password from the sign-in page with the 'Forgot password' link. We'll email you a reset link."},"results":[{"name":"Fuzzy match to reference","passed":true,"score":0.85,"type":"text_similarity","sample":null},{"name":"Embedding similarity","passed":true,"score":0.85,"type":"text_similarity","sample":null},{"name":"ROUGE-2","passed":true,"score":0.85,"type":"text_similarity","sample":null},{"name":"Helpfulness 0-10","passed":true,"score":0.85,"type":"score_model","sample":null},{"name":"Length and keyword check","passed":true,"score":0.85,"type":"python","sample":null}],"sample":{"input":[{"role":"developer","content":"Categorize a given news headline into one of the following topics: Technology, Markets, World, Business, or Sports.\\n\\n# Output Format\\n\\nRespond with the chosen category as a single word."},{"role":"user","content":""}],"output":[{"role":"assistant","content":"You can reset your password from the sign-in page with the 'Forgot password' link. We'll email you a reset link."}],"finish_reason":"stop","model":"gpt-4.1-2025-04-14","usage":{"total_tokens":120,"completion_tokens":2,"prompt_tokens":118,"cached_tokens":0},"error":null,"temperature":0,"max_completion_tokens":256,"top_p":1,"seed":42}}
{"object":"eval.run.output_item","id":"outputitem_evalrun_fx_support_1_2","created_at":1789000312,"run_id":"evalrun_fx_support_1","eval_id":"eval_fx_support_quality","status":"fail","datasource_item_id":2,"datasource_item":{"ticket":"The export button does nothing in Safari.","reference_answer":"Thanks for reporting this. We've reproduced the Safari export issue and a fix is scheduled for next week's release."},"results":[{"name":"Fuzzy match to reference","passed":false,"score":0.2,"type":"text_similarity","sample":null},{"name":"Embedding similarity","passed":false,"score":0.2,"type":"text_similarity","sample":null},{"name":"ROUGE-2","passed":false,"score":0.2,"type":"text_similarity","sample":null},{"name":"Helpfulness 0-10","passed":false,"score":0.2,"type":"score_model","sample":null},{"name":"Length and keyword check","passed":false,"score":0.2,"type":"python","sample":null}],"sample":{"input":[{"role":"developer","content":"Categorize a given news headline into one of the following topics: Technology, Markets, World, Business, or Sports.\\n\\n# Output Format\\n\\nRespond with the chosen category as a single word."},{"role":"user","content":""}],"output":[{"role":"assistant","content":"We are looking into it."}],"finish_reason":"stop","model":"gpt-4.1-2025-04-14","usage":{"total_tokens":120,"completion_tokens":2,"prompt_tokens":118,"cached_tokens":0},"error":null,"temperature":0,"max_completion_tokens":256,"top_p":1,"seed":42}}
{"object":"eval.run.output_item","id":"outputitem_evalrun_fx_support_1_3","created_at":1789000313,"run_id":"evalrun_fx_support_1","eval_id":"eval_fx_support_quality","status":"pass","datasource_item_id":3,"datasource_item":{"ticket":"Can I change my plan mid-cycle?","reference_answer":"Yes. You can change plans at any time in Billing settings, and we'll prorate the difference."},"results":[{"name":"Fuzzy match to reference","passed":true,"score":0.85,"type":"text_similarity","sample":null},{"name":"Embedding similarity","passed":true,"score":0.85,"type":"text_similarity","sample":null},{"name":"ROUGE-2","passed":true,"score":0.85,"type":"text_similarity","sample":null},{"name":"Helpfulness 0-10","passed":true,"score":0.85,"type":"score_model","sample":null},{"name":"Length and keyword check","passed":true,"score":0.85,"type":"python","sample":null}],"sample":{"input":[{"role":"developer","content":"Categorize a given news headline into one of the following topics: Technology, Markets, World, Business, or Sports.\\n\\n# Output Format\\n\\nRespond with the chosen category as a single word."},{"role":"user","content":""}],"output":[{"role":"assistant","content":"Yes. You can change plans at any time in Billing settings, and we'll prorate the difference."}],"finish_reason":"stop","model":"gpt-4.1-2025-04-14","usage":{"total_tokens":120,"completion_tokens":2,"prompt_tokens":118,"cached_tokens":0},"error":null,"temperature":0,"max_completion_tokens":256,"top_p":1,"seed":42}}
{"object":"eval.run.output_item","id":"outputitem_evalrun_fx_support_1_4","created_at":1789000314,"run_id":"evalrun_fx_support_1","eval_id":"eval_fx_support_quality","status":"pass","datasource_item_id":4,"datasource_item":{"ticket":"Do you support SSO?","reference_answer":"SSO via SAML is available on the Business plan. I can connect you with our team to set it up."},"results":[{"name":"Fuzzy match to reference","passed":true,"score":0.85,"type":"text_similarity","sample":null},{"name":"Embedding similarity","passed":true,"score":0.85,"type":"text_similarity","sample":null},{"name":"ROUGE-2","passed":true,"score":0.85,"type":"text_similarity","sample":null},{"name":"Helpfulness 0-10","passed":true,"score":0.85,"type":"score_model","sample":null},{"name":"Length and keyword check","passed":true,"score":0.85,"type":"python","sample":null}],"sample":{"input":[{"role":"developer","content":"Categorize a given news headline into one of the following topics: Technology, Markets, World, Business, or Sports.\\n\\n# Output Format\\n\\nRespond with the chosen category as a single word."},{"role":"user","content":""}],"output":[{"role":"assistant","content":"SSO via SAML is available on the Business plan. I can connect you with our team to set it up."}],"finish_reason":"stop","model":"gpt-4.1-2025-04-14","usage":{"total_tokens":120,"completion_tokens":2,"prompt_tokens":118,"cached_tokens":0},"error":null,"temperature":0,"max_completion_tokens":256,"top_p":1,"seed":42}}
{"object":"eval.run.output_item","id":"outputitem_evalrun_fx_support_1_5","created_at":1789000315,"run_id":"evalrun_fx_support_1","eval_id":"eval_fx_support_quality","status":"fail","datasource_item_id":5,"datasource_item":{"ticket":"Your app deleted my draft.","reference_answer":"I'm sorry you lost your draft. Drafts are kept for 30 days in Trash under Settings; I can restore it for you if you share the title."},"results":[{"name":"Fuzzy match to reference","passed":false,"score":0.2,"type":"text_similarity","sample":null},{"name":"Embedding similarity","passed":false,"score":0.2,"type":"text_similarity","sample":null},{"name":"ROUGE-2","passed":false,"score":0.2,"type":"text_similarity","sample":null},{"name":"Helpfulness 0-10","passed":false,"score":0.2,"type":"score_model","sample":null},{"name":"Length and keyword check","passed":false,"score":0.2,"type":"python","sample":null}],"sample":{"input":[{"role":"developer","content":"Categorize a given news headline into one of the following topics: Technology, Markets, World, Business, or Sports.\\n\\n# Output Format\\n\\nRespond with the chosen category as a single word."},{"role":"user","content":""}],"output":[{"role":"assistant","content":"We are looking into it."}],"finish_reason":"stop","model":"gpt-4.1-2025-04-14","usage":{"total_tokens":120,"completion_tokens":2,"prompt_tokens":118,"cached_tokens":0},"error":null,"temperature":0,"max_completion_tokens":256,"top_p":1,"seed":42}}
`,p=`{"object":"eval.run.output_item","id":"outputitem_evalrun_fx_support_2_0","created_at":1789006010,"run_id":"evalrun_fx_support_2","eval_id":"eval_fx_support_quality","status":"pass","datasource_item_id":0,"datasource_item":{"ticket":"My invoice shows two charges for November.","reference_answer":"I'm sorry about the duplicate charge. I've asked billing to refund the extra payment; you'll see it within 5 business days."},"results":[{"name":"Fuzzy match to reference","passed":true,"score":0.9,"type":"text_similarity","sample":null},{"name":"Embedding similarity","passed":true,"score":0.9,"type":"text_similarity","sample":null},{"name":"ROUGE-2","passed":true,"score":0.9,"type":"text_similarity","sample":null},{"name":"Helpfulness 0-10","passed":true,"score":0.9,"type":"score_model","sample":null},{"name":"Length and keyword check","passed":true,"score":0.9,"type":"python","sample":null}],"sample":{"input":[{"role":"developer","content":"Categorize a given news headline into one of the following topics: Technology, Markets, World, Business, or Sports.\\n\\n# Output Format\\n\\nRespond with the chosen category as a single word."},{"role":"user","content":""}],"output":[{"role":"assistant","content":"Sorry about the duplicate charge. I've asked billing to refund the extra payment; you'll see it within 5 business days."}],"finish_reason":"stop","model":"gpt-5.6-terra","usage":{"total_tokens":120,"completion_tokens":2,"prompt_tokens":118,"cached_tokens":0},"error":null,"temperature":0,"max_completion_tokens":256,"top_p":1,"seed":42}}
{"object":"eval.run.output_item","id":"outputitem_evalrun_fx_support_2_1","created_at":1789006011,"run_id":"evalrun_fx_support_2","eval_id":"eval_fx_support_quality","status":"pass","datasource_item_id":1,"datasource_item":{"ticket":"How do I reset my password?","reference_answer":"You can reset your password from the sign-in page with the 'Forgot password' link. We'll email you a reset link."},"results":[{"name":"Fuzzy match to reference","passed":true,"score":0.9,"type":"text_similarity","sample":null},{"name":"Embedding similarity","passed":true,"score":0.9,"type":"text_similarity","sample":null},{"name":"ROUGE-2","passed":true,"score":0.9,"type":"text_similarity","sample":null},{"name":"Helpfulness 0-10","passed":true,"score":0.9,"type":"score_model","sample":null},{"name":"Length and keyword check","passed":true,"score":0.9,"type":"python","sample":null}],"sample":{"input":[{"role":"developer","content":"Categorize a given news headline into one of the following topics: Technology, Markets, World, Business, or Sports.\\n\\n# Output Format\\n\\nRespond with the chosen category as a single word."},{"role":"user","content":""}],"output":[{"role":"assistant","content":"You can reset your password from the sign-in page with the 'Forgot password' link. We'll email you a reset link."}],"finish_reason":"stop","model":"gpt-5.6-terra","usage":{"total_tokens":120,"completion_tokens":2,"prompt_tokens":118,"cached_tokens":0},"error":null,"temperature":0,"max_completion_tokens":256,"top_p":1,"seed":42}}
{"object":"eval.run.output_item","id":"outputitem_evalrun_fx_support_2_2","created_at":1789006012,"run_id":"evalrun_fx_support_2","eval_id":"eval_fx_support_quality","status":"fail","datasource_item_id":2,"datasource_item":{"ticket":"The export button does nothing in Safari.","reference_answer":"Thanks for reporting this. We've reproduced the Safari export issue and a fix is scheduled for next week's release."},"results":[{"name":"Fuzzy match to reference","passed":false,"score":0.25,"type":"text_similarity","sample":null},{"name":"Embedding similarity","passed":false,"score":0.25,"type":"text_similarity","sample":null},{"name":"ROUGE-2","passed":false,"score":0.25,"type":"text_similarity","sample":null},{"name":"Helpfulness 0-10","passed":false,"score":0.25,"type":"score_model","sample":null},{"name":"Length and keyword check","passed":false,"score":0.25,"type":"python","sample":null}],"sample":{"input":[{"role":"developer","content":"Categorize a given news headline into one of the following topics: Technology, Markets, World, Business, or Sports.\\n\\n# Output Format\\n\\nRespond with the chosen category as a single word."},{"role":"user","content":""}],"output":[{"role":"assistant","content":"We are looking into it."}],"finish_reason":"stop","model":"gpt-5.6-terra","usage":{"total_tokens":120,"completion_tokens":2,"prompt_tokens":118,"cached_tokens":0},"error":null,"temperature":0,"max_completion_tokens":256,"top_p":1,"seed":42}}
{"object":"eval.run.output_item","id":"outputitem_evalrun_fx_support_2_3","created_at":1789006013,"run_id":"evalrun_fx_support_2","eval_id":"eval_fx_support_quality","status":"pass","datasource_item_id":3,"datasource_item":{"ticket":"Can I change my plan mid-cycle?","reference_answer":"Yes. You can change plans at any time in Billing settings, and we'll prorate the difference."},"results":[{"name":"Fuzzy match to reference","passed":true,"score":0.9,"type":"text_similarity","sample":null},{"name":"Embedding similarity","passed":true,"score":0.9,"type":"text_similarity","sample":null},{"name":"ROUGE-2","passed":true,"score":0.9,"type":"text_similarity","sample":null},{"name":"Helpfulness 0-10","passed":true,"score":0.9,"type":"score_model","sample":null},{"name":"Length and keyword check","passed":true,"score":0.9,"type":"python","sample":null}],"sample":{"input":[{"role":"developer","content":"Categorize a given news headline into one of the following topics: Technology, Markets, World, Business, or Sports.\\n\\n# Output Format\\n\\nRespond with the chosen category as a single word."},{"role":"user","content":""}],"output":[{"role":"assistant","content":"Yes. You can change plans at any time in Billing settings, and we'll prorate the difference."}],"finish_reason":"stop","model":"gpt-5.6-terra","usage":{"total_tokens":120,"completion_tokens":2,"prompt_tokens":118,"cached_tokens":0},"error":null,"temperature":0,"max_completion_tokens":256,"top_p":1,"seed":42}}
{"object":"eval.run.output_item","id":"outputitem_evalrun_fx_support_2_4","created_at":1789006014,"run_id":"evalrun_fx_support_2","eval_id":"eval_fx_support_quality","status":"pass","datasource_item_id":4,"datasource_item":{"ticket":"Do you support SSO?","reference_answer":"SSO via SAML is available on the Business plan. I can connect you with our team to set it up."},"results":[{"name":"Fuzzy match to reference","passed":true,"score":0.9,"type":"text_similarity","sample":null},{"name":"Embedding similarity","passed":true,"score":0.9,"type":"text_similarity","sample":null},{"name":"ROUGE-2","passed":true,"score":0.9,"type":"text_similarity","sample":null},{"name":"Helpfulness 0-10","passed":true,"score":0.9,"type":"score_model","sample":null},{"name":"Length and keyword check","passed":true,"score":0.9,"type":"python","sample":null}],"sample":{"input":[{"role":"developer","content":"Categorize a given news headline into one of the following topics: Technology, Markets, World, Business, or Sports.\\n\\n# Output Format\\n\\nRespond with the chosen category as a single word."},{"role":"user","content":""}],"output":[{"role":"assistant","content":"SSO via SAML is available on the Business plan. I can connect you with our team to set it up."}],"finish_reason":"stop","model":"gpt-5.6-terra","usage":{"total_tokens":120,"completion_tokens":2,"prompt_tokens":118,"cached_tokens":0},"error":null,"temperature":0,"max_completion_tokens":256,"top_p":1,"seed":42}}
{"object":"eval.run.output_item","id":"outputitem_evalrun_fx_support_2_5","created_at":1789006015,"run_id":"evalrun_fx_support_2","eval_id":"eval_fx_support_quality","status":"fail","datasource_item_id":5,"datasource_item":{"ticket":"Your app deleted my draft.","reference_answer":"I'm sorry you lost your draft. Drafts are kept for 30 days in Trash under Settings; I can restore it for you if you share the title."},"results":[{"name":"Fuzzy match to reference","passed":false,"score":0.25,"type":"text_similarity","sample":null},{"name":"Embedding similarity","passed":false,"score":0.25,"type":"text_similarity","sample":null},{"name":"ROUGE-2","passed":false,"score":0.25,"type":"text_similarity","sample":null},{"name":"Helpfulness 0-10","passed":false,"score":0.25,"type":"score_model","sample":null},{"name":"Length and keyword check","passed":false,"score":0.25,"type":"python","sample":null}],"sample":{"input":[{"role":"developer","content":"Categorize a given news headline into one of the following topics: Technology, Markets, World, Business, or Sports.\\n\\n# Output Format\\n\\nRespond with the chosen category as a single word."},{"role":"user","content":""}],"output":[{"role":"assistant","content":"We are looking into it."}],"finish_reason":"stop","model":"gpt-5.6-terra","usage":{"total_tokens":120,"completion_tokens":2,"prompt_tokens":118,"cached_tokens":0},"error":null,"temperature":0,"max_completion_tokens":256,"top_p":1,"seed":42}}
`,m=`{
  "object": "list",
  "data": [
    {
      "object": "eval.run",
      "id": "evalrun_fx_support_1",
      "eval_id": "eval_fx_support_quality",
      "status": "completed",
      "model": "gpt-4.1-2025-04-14",
      "name": "gpt-4.1-2025-04-14 (completions)",
      "created_at": 1789000300,
      "result_counts": {
        "total": 6,
        "errored": 0,
        "passed": 4,
        "failed": 2
      },
      "per_testing_criteria_results": [
        {
          "testing_criteria": "Fuzzy match to reference",
          "passed": 4,
          "failed": 2
        },
        {
          "testing_criteria": "Embedding similarity",
          "passed": 4,
          "failed": 2
        },
        {
          "testing_criteria": "ROUGE-2",
          "passed": 4,
          "failed": 2
        },
        {
          "testing_criteria": "Helpfulness 0-10",
          "passed": 4,
          "failed": 2
        },
        {
          "testing_criteria": "Length and keyword check",
          "passed": 4,
          "failed": 2
        }
      ],
      "data_source": {
        "type": "completions",
        "source": {
          "type": "file_id",
          "id": "file-fxSupport01"
        },
        "input_messages": {
          "type": "template",
          "template": [
            {
              "role": "developer",
              "content": "You are a helpful support assistant. Be concise, accurate, and friendly. Do not invent policy details."
            },
            {
              "role": "user",
              "content": "Customer ticket: {{ item.ticket }}. Write a reply to the customer."
            }
          ]
        },
        "model": "gpt-4.1-2025-04-14",
        "sampling_params": {
          "temperature": 0.2,
          "top_p": 1,
          "max_completion_tokens": 400,
          "seed": 7
        }
      },
      "error": null,
      "metadata": {
        "team": "support"
      }
    },
    {
      "object": "eval.run",
      "id": "evalrun_fx_support_2",
      "eval_id": "eval_fx_support_quality",
      "status": "completed",
      "model": "gpt-5.6-terra",
      "name": "gpt-5.6-terra (responses)",
      "created_at": 1789006000,
      "result_counts": {
        "total": 6,
        "errored": 0,
        "passed": 4,
        "failed": 2
      },
      "per_testing_criteria_results": [
        {
          "testing_criteria": "Fuzzy match to reference",
          "passed": 4,
          "failed": 2
        },
        {
          "testing_criteria": "Embedding similarity",
          "passed": 4,
          "failed": 2
        },
        {
          "testing_criteria": "ROUGE-2",
          "passed": 4,
          "failed": 2
        },
        {
          "testing_criteria": "Helpfulness 0-10",
          "passed": 4,
          "failed": 2
        },
        {
          "testing_criteria": "Length and keyword check",
          "passed": 4,
          "failed": 2
        }
      ],
      "data_source": {
        "type": "responses",
        "source": {
          "type": "file_id",
          "id": "file-fxSupport01"
        },
        "input_messages": {
          "type": "template",
          "template": [
            {
              "role": "developer",
              "content": "You are a helpful support assistant. Be concise, accurate, and friendly. Do not invent policy details."
            },
            {
              "role": "user",
              "content": "Customer ticket: {{ item.ticket }}. Write a reply to the customer."
            }
          ]
        },
        "model": "gpt-5.6-terra",
        "sampling_params": {
          "temperature": 0.2,
          "max_completion_tokens": 400,
          "reasoning_effort": "low",
          "seed": 7
        }
      },
      "error": null,
      "metadata": {
        "team": "support"
      }
    }
  ],
  "has_more": false
}
`,h=`{
  "exported_at": 1789000800,
  "api": "https://api.openai.com/v1",
  "evals": [
    {
      "id": "eval_fx_news_topics",
      "name": "News headline topic classifier"
    },
    {
      "id": "eval_fx_support_quality",
      "name": "Support reply quality"
    },
    {
      "id": "eval_fx_precomputed",
      "name": "Pre-computed summary checks"
    },
    {
      "id": "eval_fx_push_summaries",
      "name": "Push notification summaries"
    }
  ],
  "warnings": []
}
`,g=`Write release notes for version {{version}} in a friendly tone.
Highlights:
{{highlights}}
`,_=`{
  "object": "prompt",
  "id": "pmpt_fx_support_reply",
  "name": "support-reply",
  "description": "Replies to support tickets (synthetic fixture)",
  "latest_version": "3",
  "versions": [
    {
      "version": "1",
      "instructions": "You are a helpful support assistant. Be concise, accurate, and friendly.\\nCustomer name: {{customer_name}}. Issue: {{issue}}. Write a response to the customer.",
      "variables": [
        "customer_name",
        "issue"
      ]
    },
    {
      "version": "2",
      "messages": [
        {
          "role": "developer",
          "content": "You are a helpful support assistant. Be concise, accurate, and friendly. Do not invent policy details."
        },
        {
          "role": "user",
          "content": "Customer name: {{ customer_name }}. Issue: {{ issue }}. Write a response to the customer."
        }
      ],
      "variables": {
        "customer_name": "Acme",
        "issue": "billing question"
      }
    },
    {
      "version": "3",
      "model": "gpt-5.6-terra",
      "messages": [
        {
          "role": "developer",
          "content": [
            {
              "type": "input_text",
              "text": "You are a helpful support assistant. Do not invent policy details.\\nAlways answer in the customer's language. Use \`code\` formatting only for commands, never for names.\\nReturn JSON like {\\"reply\\": \\"...\\", \\"tone\\": \\"friendly\\"} when {{ output_format }} is json; the price shown is \${price} USD (a literal, not a variable)."
            }
          ]
        },
        {
          "role": "user",
          "content": [
            {
              "type": "input_text",
              "text": "Customer name: {{customer_name}}. Plan: {{ plan.tier }}. Issue: {{issue}}.\\nBackslash \\\\ and \\"quotes\\" and unicode: café, 日本語."
            }
          ]
        }
      ],
      "variables": [
        "customer_name",
        "issue",
        "plan.tier",
        "output_format"
      ]
    }
  ]
}
`,v=`{
  "id": "pmpt_fx_triage",
  "name": "Ticket triage",
  "version": "1",
  "model": "gpt-5.1",
  "input": [
    {
      "role": "system",
      "content": [
        {
          "type": "input_text",
          "text": "Classify the ticket into one of: billing, bug, how-to, other."
        }
      ]
    },
    {
      "role": "user",
      "content": [
        {
          "type": "input_text",
          "text": "{{ticket_text}}"
        }
      ]
    }
  ],
  "variables": {
    "ticket_text": "The export button does nothing."
  }
}
`,y=Uint8Array,b=Uint16Array,x=Int32Array,S=new y([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),ee=new y([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),te=new y([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),C=function(e,t){for(var n=new b(31),r=0;r<31;++r)n[r]=t+=1<<e[r-1];for(var i=new x(n[30]),r=1;r<30;++r)for(var a=n[r];a<n[r+1];++a)i[a]=a-n[r]<<5|r;return{b:n,r:i}},w=C(S,2),T=w.b,E=w.r;T[28]=258,E[258]=28;var D=C(ee,0);D.b;for(var ne=D.r,O=new b(32768),k=0;k<32768;++k){var A=(k&43690)>>1|(k&21845)<<1;A=(A&52428)>>2|(A&13107)<<2,A=(A&61680)>>4|(A&3855)<<4,O[k]=((A&65280)>>8|(A&255)<<8)>>1}for(var re=(function(e,t,n){for(var r=e.length,i=0,a=new b(t);i<r;++i)e[i]&&++a[e[i]-1];var o=new b(t);for(i=1;i<t;++i)o[i]=o[i-1]+a[i-1]<<1;var s;if(n){s=new b(1<<t);var c=15-t;for(i=0;i<r;++i)if(e[i])for(var l=i<<4|e[i],u=t-e[i],d=o[e[i]-1]++<<u,f=d|(1<<u)-1;d<=f;++d)s[O[d]>>c]=l}else for(s=new b(r),i=0;i<r;++i)e[i]&&(s[i]=O[o[e[i]-1]++]>>15-e[i]);return s}),j=new y(288),k=0;k<144;++k)j[k]=8;for(var k=144;k<256;++k)j[k]=9;for(var k=256;k<280;++k)j[k]=7;for(var k=280;k<288;++k)j[k]=8;for(var ie=new y(32),k=0;k<32;++k)ie[k]=5;var ae=re(j,9,0),oe=re(ie,5,0),se=function(e){return(e+7)/8|0},ce=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new y(e.subarray(t,n))},M=[`unexpected EOF`,`invalid block type`,`invalid length/literal`,`invalid distance`,`stream finished`,`no stream handler`,,`no callback`,`invalid UTF-8 data`,`extra field too long`,`date not in range 1980-2099`,`filename too long`,`stream finishing`,`invalid zip data`],N=function(e,t,n){var r=Error(t||M[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,N),!n)throw r;return r},P=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8},F=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8,e[r+2]|=n>>16},le=function(e,t){for(var n=[],r=0;r<e.length;++r)e[r]&&n.push({s:r,f:e[r]});var i=n.length,a=n.slice();if(!i)return{t:he,l:0};if(i==1){var o=new y(n[0].s+1);return o[n[0].s]=1,{t:o,l:1}}n.sort(function(e,t){return e.f-t.f}),n.push({s:-1,f:25001});var s=n[0],c=n[1],l=0,u=1,d=2;for(n[0]={s:-1,f:s.f+c.f,l:s,r:c};u!=i-1;)s=n[n[l].f<n[d].f?l++:d++],c=n[l!=u&&n[l].f<n[d].f?l++:d++],n[u++]={s:-1,f:s.f+c.f,l:s,r:c};for(var f=a[0].s,r=1;r<i;++r)a[r].s>f&&(f=a[r].s);var p=new b(f+1),m=I(n[u-1],p,0);if(m>t){var r=0,h=0,g=m-t,_=1<<g;for(a.sort(function(e,t){return p[t.s]-p[e.s]||e.f-t.f});r<i;++r){var v=a[r].s;if(p[v]>t)h+=_-(1<<m-p[v]),p[v]=t;else break}for(h>>=g;h>0;){var x=a[r].s;p[x]<t?h-=1<<t-p[x]++-1:++r}for(;r>=0&&h;--r){var S=a[r].s;p[S]==t&&(--p[S],++h)}m=t}return{t:new y(p),l:m}},I=function(e,t,n){return e.s==-1?Math.max(I(e.l,t,n+1),I(e.r,t,n+1)):t[e.s]=n},ue=function(e){for(var t=e.length;t&&!e[--t];);for(var n=new b(++t),r=0,i=e[0],a=1,o=function(e){n[r++]=e},s=1;s<=t;++s)if(e[s]==i&&s!=t)++a;else{if(!i&&a>2){for(;a>138;a-=138)o(32754);a>2&&(o(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}else if(a>3){for(o(i),--a;a>6;a-=6)o(8304);a>2&&(o(a-3<<5|8208),a=0)}for(;a--;)o(i);a=1,i=e[s]}return{c:n.subarray(0,r),n:t}},de=function(e,t){for(var n=0,r=0;r<t.length;++r)n+=e[r]*t[r];return n},fe=function(e,t,n){var r=n.length,i=se(t+2);e[i]=r&255,e[i+1]=r>>8,e[i+2]=e[i]^255,e[i+3]=e[i+1]^255;for(var a=0;a<r;++a)e[i+a+4]=n[a];return(i+4+r)*8},pe=function(e,t,n,r,i,a,o,s,c,l,u){P(t,u++,n),++i[256];for(var d=le(i,15),f=d.t,p=d.l,m=le(a,15),h=m.t,g=m.l,_=ue(f),v=_.c,y=_.n,x=ue(h),C=x.c,w=x.n,T=new b(19),E=0;E<v.length;++E)++T[v[E]&31];for(var E=0;E<C.length;++E)++T[C[E]&31];for(var D=le(T,7),ne=D.t,O=D.l,k=19;k>4&&!ne[te[k-1]];--k);var A=l+5<<3,se=de(i,j)+de(a,ie)+o,ce=de(i,f)+de(a,h)+o+14+3*k+de(T,ne)+2*T[16]+3*T[17]+7*T[18];if(c>=0&&A<=se&&A<=ce)return fe(t,u,e.subarray(c,c+l));var M,N,I,pe;if(P(t,u,1+(ce<se)),u+=2,ce<se){M=re(f,p,0),N=f,I=re(h,g,0),pe=h;var me=re(ne,O,0);P(t,u,y-257),P(t,u+5,w-1),P(t,u+10,k-4),u+=14;for(var E=0;E<k;++E)P(t,u+3*E,ne[te[E]]);u+=3*k;for(var he=[v,C],L=0;L<2;++L)for(var ge=he[L],E=0;E<ge.length;++E){var R=ge[E]&31;P(t,u,me[R]),u+=ne[R],R>15&&(P(t,u,ge[E]>>5&127),u+=ge[E]>>12)}}else M=ae,N=j,I=oe,pe=ie;for(var E=0;E<s;++E){var z=r[E];if(z>255){var R=z>>18&31;F(t,u,M[R+257]),u+=N[R+257],R>7&&(P(t,u,z>>23&31),u+=S[R]);var _e=z&31;F(t,u,I[_e]),u+=pe[_e],_e>3&&(F(t,u,z>>5&8191),u+=ee[_e])}else F(t,u,M[z]),u+=N[z]}return F(t,u,M[256]),u+N[256]},me=new x([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),he=new y(0),L=function(e,t,n,r,i,a){var o=a.z||e.length,s=new y(r+o+5*(1+Math.ceil(o/7e3))+i),c=s.subarray(r,s.length-i),l=a.l,u=(a.r||0)&7;if(t){u&&(c[0]=a.r>>3);for(var d=me[t-1],f=d>>13,p=d&8191,m=(1<<n)-1,h=a.p||new b(32768),g=a.h||new b(m+1),_=Math.ceil(n/3),v=2*_,te=function(t){return(e[t]^e[t+1]<<_^e[t+2]<<v)&m},C=new x(25e3),w=new b(288),T=new b(32),D=0,O=0,k=a.i||0,A=0,re=a.w||0,j=0;k+2<o;++k){var ie=te(k),ae=k&32767,oe=g[ie];if(h[ae]=oe,g[ie]=ae,re<=k){var M=o-k;if((D>7e3||A>24576)&&(M>423||!l)){u=pe(e,c,0,C,w,T,O,A,j,k-j,u),A=D=O=0,j=k;for(var N=0;N<286;++N)w[N]=0;for(var N=0;N<30;++N)T[N]=0}var P=2,F=0,le=p,I=ae-oe&32767;if(M>2&&ie==te(k-I))for(var ue=Math.min(f,M)-1,de=Math.min(32767,k),he=Math.min(258,M);I<=de&&--le&&ae!=oe;){if(e[k+P]==e[k+P-I]){for(var L=0;L<he&&e[k+L]==e[k+L-I];++L);if(L>P){if(P=L,F=I,L>ue)break;for(var ge=Math.min(I,L-2),R=0,N=0;N<ge;++N){var z=k-I+N&32767,_e=z-h[z]&32767;_e>R&&(R=_e,oe=z)}}}ae=oe,oe=h[ae],I+=ae-oe&32767}if(F){C[A++]=268435456|E[P]<<18|ne[F];var B=E[P]&31,ve=ne[F]&31;O+=S[B]+ee[ve],++w[257+B],++T[ve],re=k+P,++D}else C[A++]=e[k],++w[e[k]]}}for(k=Math.max(k,re);k<o;++k)C[A++]=e[k],++w[e[k]];u=pe(e,c,l,C,w,T,O,A,j,k-j,u),l||(a.r=u&7|c[u/8|0]<<3,u-=7,a.h=g,a.p=h,a.i=k,a.w=re)}else{for(var k=a.w||0;k<o+l;k+=65535){var ye=k+65535;ye>=o&&(c[u/8|0]=l,ye=o),u=fe(c,u+1,e.subarray(k,ye))}a.i=o}return ce(s,0,r+se(u)+i)},ge=(function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var n=t,r=9;--r;)n=(n&1&&-306674912)^n>>>1;e[t]=n}return e})(),R=function(){var e=-1;return{p:function(t){for(var n=e,r=0;r<t.length;++r)n=ge[n&255^t[r]]^n>>>8;e=n},d:function(){return~e}}},z=function(e,t,n,r,i){if(!i&&(i={l:1},t.dictionary)){var a=t.dictionary.subarray(-32768),o=new y(a.length+e.length);o.set(a),o.set(e,a.length),e=o,i.w=a.length}return L(e,t.level==null?6:t.level,t.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,n,r,i)},_e=function(e,t){var n={};for(var r in e)n[r]=e[r];for(var r in t)n[r]=t[r];return n},B=function(e,t,n){for(;n;++t)e[t]=n,n>>>=8};function ve(e,t){return z(e,t||{},0,0)}var ye=function(e,t,n,r){for(var i in e){var a=e[i],o=t+i,s=r;Array.isArray(a)&&(s=_e(r,a[1]),a=a[0]),ArrayBuffer.isView(a)?n[o]=[a,s]:(n[o+=`/`]=[new y(0),s],ye(a,o,n,r))}},be=typeof TextEncoder<`u`&&new TextEncoder,xe=typeof TextDecoder<`u`&&new TextDecoder;try{xe.decode(he,{stream:!0})}catch{}function Se(e,t){if(t){for(var n=new y(e.length),r=0;r<e.length;++r)n[r]=e.charCodeAt(r);return n}if(be)return be.encode(e);for(var i=e.length,a=new y(e.length+(e.length>>1)),o=0,s=function(e){a[o++]=e},r=0;r<i;++r){if(o+5>a.length){var c=new y(o+8+(i-r<<1));c.set(a),a=c}var l=e.charCodeAt(r);l<128||t?s(l):l<2048?(s(192|l>>6),s(128|l&63)):l>55295&&l<57344?(l=65536+(l&1047552)|e.charCodeAt(++r)&1023,s(240|l>>18),s(128|l>>12&63),s(128|l>>6&63),s(128|l&63)):(s(224|l>>12),s(128|l>>6&63),s(128|l&63))}return ce(a,0,o)}var Ce=function(e){var t=0;if(e)for(var n in e){var r=e[n].length;r>65535&&N(9),t+=r+4}return t},we=function(e,t,n,r,i,a,o,s){var c=r.length,l=n.extra,u=s&&s.length,d=Ce(l);B(e,t,o==null?67324752:33639248),t+=4,o!=null&&(e[t++]=20,e[t++]=n.os),e[t]=20,t+=2,e[t++]=n.flag<<1|(a<0&&8),e[t++]=i&&8,e[t++]=n.compression&255,e[t++]=n.compression>>8;var f=new Date(n.mtime==null?Date.now():n.mtime),p=f.getFullYear()-1980;if((p<0||p>119)&&N(10),B(e,t,p<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),t+=4,a!=-1&&(B(e,t,n.crc),B(e,t+4,a<0?-a-2:a),B(e,t+8,n.size)),B(e,t+12,c),B(e,t+14,d),t+=16,o!=null&&(B(e,t,u),B(e,t+6,n.attrs),B(e,t+10,o),t+=14),e.set(r,t),t+=c,d)for(var m in l){var h=l[m],g=h.length;B(e,t,+m),B(e,t+2,g),e.set(h,t+4),t+=4+g}return u&&(e.set(s,t),t+=u),t},Te=function(e,t,n,r,i){B(e,t,101010256),B(e,t+8,n),B(e,t+10,n),B(e,t+12,r),B(e,t+16,i)};function Ee(e,t){t||={};var n={},r=[];ye(e,``,n,t);var i=0,a=0;for(var o in n){var s=n[o],c=s[0],l=s[1],u=l.level==0?0:8,d=Se(o),f=d.length,p=l.comment,m=p&&Se(p),h=m&&m.length,g=Ce(l.extra);f>65535&&N(11);var _=u?ve(c,l):c,v=_.length,b=R();b.p(c),r.push(_e(l,{size:c.length,crc:b.d(),c:_,f:d,m,u:f!=o.length||m&&p.length!=h,o:i,compression:u})),i+=30+f+g+v,a+=76+2*(f+g)+(h||0)+v}for(var x=new y(a+22),S=i,ee=a-i,te=0;te<r.length;++te){var d=r[te];we(x,d.o,d,d.f,d.u,d.c.length);var C=30+d.f.length+Ce(d.extra);x.set(d.c,d.o+C),we(x,i,d,d.f,d.u,d.c.length,d.o,d.m),i+=16+C+(d.m?d.m.length:0)}return Te(x,i,r.length,ee,S),x}var De=Symbol.for(`yaml.alias`),Oe=Symbol.for(`yaml.document`),ke=Symbol.for(`yaml.map`),Ae=Symbol.for(`yaml.pair`),je=Symbol.for(`yaml.scalar`),Me=Symbol.for(`yaml.seq`),V=Symbol.for(`yaml.node.type`),Ne=e=>!!e&&typeof e==`object`&&e[V]===De,Pe=e=>!!e&&typeof e==`object`&&e[V]===Oe,Fe=e=>!!e&&typeof e==`object`&&e[V]===ke,H=e=>!!e&&typeof e==`object`&&e[V]===Ae,U=e=>!!e&&typeof e==`object`&&e[V]===je,Ie=e=>!!e&&typeof e==`object`&&e[V]===Me;function W(e){if(e&&typeof e==`object`)switch(e[V]){case ke:case Me:return!0}return!1}function G(e){if(e&&typeof e==`object`)switch(e[V]){case De:case ke:case je:case Me:return!0}return!1}var Le=e=>(U(e)||W(e))&&!!e.anchor,Re=Symbol(`break visit`),ze=Symbol(`skip children`),Be=Symbol(`remove node`);function Ve(e,t){let n=Ue(t);Pe(e)?He(null,e.contents,n,Object.freeze([e]))===Be&&(e.contents=null):He(null,e,n,Object.freeze([]))}Ve.BREAK=Re,Ve.SKIP=ze,Ve.REMOVE=Be;function He(e,t,n,r){let i=We(e,t,n,r);if(G(i)||H(i))return Ge(e,r,i),He(e,i,n,r);if(typeof i!=`symbol`){if(W(t)){r=Object.freeze(r.concat(t));for(let e=0;e<t.items.length;++e){let i=He(e,t.items[e],n,r);if(typeof i==`number`)e=i-1;else if(i===Re)return Re;else i===Be&&(t.items.splice(e,1),--e)}}else if(H(t)){r=Object.freeze(r.concat(t));let e=He(`key`,t.key,n,r);if(e===Re)return Re;e===Be&&(t.key=null);let i=He(`value`,t.value,n,r);if(i===Re)return Re;i===Be&&(t.value=null)}}return i}function Ue(e){return typeof e==`object`&&(e.Collection||e.Node||e.Value)?Object.assign({Alias:e.Node,Map:e.Node,Scalar:e.Node,Seq:e.Node},e.Value&&{Map:e.Value,Scalar:e.Value,Seq:e.Value},e.Collection&&{Map:e.Collection,Seq:e.Collection},e):e}function We(e,t,n,r){if(typeof n==`function`)return n(e,t,r);if(Fe(t))return n.Map?.(e,t,r);if(Ie(t))return n.Seq?.(e,t,r);if(H(t))return n.Pair?.(e,t,r);if(U(t))return n.Scalar?.(e,t,r);if(Ne(t))return n.Alias?.(e,t,r)}function Ge(e,t,n){let r=t[t.length-1];if(W(r))r.items[e]=n;else if(H(r))e===`key`?r.key=n:r.value=n;else if(Pe(r))r.contents=n;else{let e=Ne(r)?`alias`:`scalar`;throw Error(`Cannot replace node with ${e} parent`)}}var Ke={"!":`%21`,",":`%2C`,"[":`%5B`,"]":`%5D`,"{":`%7B`,"}":`%7D`},qe=e=>e.replace(/[!,[\]{}]/g,e=>Ke[e]),Je=class e{constructor(t,n){this.docStart=null,this.docEnd=!1,this.yaml=Object.assign({},e.defaultYaml,t),this.tags=Object.assign({},e.defaultTags,n)}clone(){let t=new e(this.yaml,this.tags);return t.docStart=this.docStart,t}atDocument(){let t=new e(this.yaml,this.tags);switch(this.yaml.version){case`1.1`:this.atNextDocument=!0;break;case`1.2`:this.atNextDocument=!1,this.yaml={explicit:e.defaultYaml.explicit,version:`1.2`},this.tags=Object.assign({},e.defaultTags)}return t}add(t,n){this.atNextDocument&&=(this.yaml={explicit:e.defaultYaml.explicit,version:`1.1`},this.tags=Object.assign({},e.defaultTags),!1);let r=t.trim().split(/[ \t]+/),i=r.shift();switch(i){case`%TAG`:{if(r.length!==2&&(n(0,`%TAG directive should contain exactly two parts`),r.length<2))return!1;let[e,t]=r;return this.tags[e]=t,!0}case`%YAML`:{if(this.yaml.explicit=!0,r.length!==1)return n(0,`%YAML directive should contain exactly one part`),!1;let[e]=r;if(e===`1.1`||e===`1.2`)return this.yaml.version=e,!0;{let t=/^\d+\.\d+$/.test(e);return n(6,`Unsupported YAML version ${e}`,t),!1}}default:return n(0,`Unknown directive ${i}`,!0),!1}}tagName(e,t){if(e===`!`)return`!`;if(e[0]!==`!`)return t(`Not a valid tag: ${e}`),null;if(e[1]===`<`){let n=e.slice(2,-1);return n===`!`||n===`!!`?(t(`Verbatim tags aren't resolved, so ${e} is invalid.`),null):(e[e.length-1]!==`>`&&t(`Verbatim tags must end with a >`),n)}let[,n,r]=e.match(/^(.*!)([^!]*)$/s);r||t(`The ${e} tag has no suffix`);let i=this.tags[n];if(i)try{return i+decodeURIComponent(r)}catch(e){return t(String(e)),null}return n===`!`?e:(t(`Could not resolve tag: ${e}`),null)}tagString(e){for(let[t,n]of Object.entries(this.tags))if(e.startsWith(n))return t+qe(e.substring(n.length));return e[0]===`!`?e:`!<${e}>`}toString(e){let t=this.yaml.explicit?[`%YAML ${this.yaml.version||`1.2`}`]:[],n=Object.entries(this.tags),r;if(e&&n.length>0&&G(e.contents)){let t={};Ve(e.contents,(e,n)=>{G(n)&&n.tag&&(t[n.tag]=!0)}),r=Object.keys(t)}else r=[];for(let[i,a]of n)i===`!!`&&a===`tag:yaml.org,2002:`||e&&!r.some(e=>e.startsWith(a))||t.push(`%TAG ${i} ${a}`);return t.join(`
`)}};Je.defaultYaml={explicit:!1,version:`1.2`},Je.defaultTags={"!!":`tag:yaml.org,2002:`};function Ye(e){if(/[\x00-\x19\s,[\]{}]/.test(e)){let t=`Anchor must not contain whitespace or control characters: ${JSON.stringify(e)}`;throw Error(t)}return!0}function Xe(e){let t=new Set;return Ve(e,{Value(e,n){n.anchor&&t.add(n.anchor)}}),t}function Ze(e,t){for(let n=1;;++n){let r=`${e}${n}`;if(!t.has(r))return r}}function Qe(e,t){let n=[],r=new Map,i=null;return{onAnchor:r=>{n.push(r),i??=Xe(e);let a=Ze(t,i);return i.add(a),a},setAnchors:()=>{for(let e of n){let t=r.get(e);if(typeof t==`object`&&t.anchor&&(U(t.node)||W(t.node)))t.node.anchor=t.anchor;else{let t=Error(`Failed to resolve repeated object (this should not happen)`);throw t.source=e,t}}},sourceObjects:r}}function $e(e,t,n,r){if(r&&typeof r==`object`){if(Array.isArray(r))for(let t=0,n=r.length;t<n;++t){let n=r[t],i=$e(e,r,String(t),n);i===void 0?delete r[t]:i!==n&&(r[t]=i)}else if(r instanceof Map)for(let t of Array.from(r.keys())){let n=r.get(t),i=$e(e,r,t,n);i===void 0?r.delete(t):i!==n&&r.set(t,i)}else if(r instanceof Set)for(let t of Array.from(r)){let n=$e(e,r,t,t);n===void 0?r.delete(t):n!==t&&(r.delete(t),r.add(n))}else for(let[t,n]of Object.entries(r)){let i=$e(e,r,t,n);i===void 0?delete r[t]:i!==n&&(r[t]=i)}}return e.call(t,n,r)}function K(e,t,n){if(Array.isArray(e))return e.map((e,t)=>K(e,String(t),n));if(e&&typeof e.toJSON==`function`){if(!n||!Le(e))return e.toJSON(t,n);let r={aliasCount:0,count:1,res:void 0};n.anchors.set(e,r),n.onCreate=e=>{r.res=e,delete n.onCreate};let i=e.toJSON(t,n);return n.onCreate&&n.onCreate(i),i}return typeof e==`bigint`&&!n?.keep?Number(e):e}var et=class{constructor(e){Object.defineProperty(this,V,{value:e})}clone(){let e=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return this.range&&(e.range=this.range.slice()),e}toJS(e,{mapAsMap:t,maxAliasCount:n,onAnchor:r,reviver:i}={}){if(!Pe(e))throw TypeError(`A document argument is required`);let a={anchors:new Map,doc:e,keep:!0,mapAsMap:t===!0,mapKeyWarned:!1,maxAliasCount:typeof n==`number`?n:100},o=K(this,``,a);if(typeof r==`function`)for(let{count:e,res:t}of a.anchors.values())r(t,e);return typeof i==`function`?$e(i,{"":o},``,o):o}},tt=class extends et{constructor(e){super(De),this.source=e,Object.defineProperty(this,"tag",{set(){throw Error(`Alias nodes cannot have tags`)}})}resolve(e,t){if(t?.maxAliasCount===0)throw ReferenceError(`Alias resolution is disabled`);let n;t?.aliasResolveCache?n=t.aliasResolveCache:(n=[],Ve(e,{Node:(e,t)=>{(Ne(t)||Le(t))&&n.push(t)}}),t&&(t.aliasResolveCache=n));let r;for(let e of n){if(e===this)break;e.anchor===this.source&&(r=e)}if(r&&t){let{anchors:e,doc:n,maxAliasCount:i}=t,a=e.get(r);if(a||=(K(r,null,t),e.get(r)),a?.res===void 0)throw ReferenceError(`This should not happen: Alias anchor was not resolved?`);if(i>=0&&(a.count+=1,a.aliasCount===0&&(a.aliasCount=nt(n,r,e)),a.count*a.aliasCount>i))throw ReferenceError(`Excessive alias count indicates a resource exhaustion attack`)}return r}toJSON(e,t){if(!t)return{source:this.source};let n=this.resolve(t.doc,t);if(!n){let e=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw ReferenceError(e)}return t.anchors.get(n).res}toString(e,t,n){let r=`*${this.source}`;if(e){if(Ye(this.source),e.options.verifyAliasOrder&&!e.anchors.has(this.source)){let e=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw Error(e)}if(e.implicitKey)return`${r} `}return r}};function nt(e,t,n){if(Ne(t)){let r=t.resolve(e),i=n&&r&&n.get(r);return i?i.count*i.aliasCount:0}if(W(t)){let r=0;for(let i of t.items){let t=nt(e,i,n);t>r&&(r=t)}return r}if(H(t)){let r=nt(e,t.key,n),i=nt(e,t.value,n);return Math.max(r,i)}return 1}var rt=e=>!e||typeof e!=`function`&&typeof e!=`object`,q=class extends et{constructor(e){super(je),this.value=e}toJSON(e,t){return t?.keep?this.value:K(this.value,e,t)}toString(){return String(this.value)}};q.BLOCK_FOLDED=`BLOCK_FOLDED`,q.BLOCK_LITERAL=`BLOCK_LITERAL`,q.PLAIN=`PLAIN`,q.QUOTE_DOUBLE=`QUOTE_DOUBLE`,q.QUOTE_SINGLE=`QUOTE_SINGLE`;var it=`tag:yaml.org,2002:`;function at(e,t,n){if(t){let e=n.filter(e=>e.tag===t),r=e.find(e=>!e.format)??e[0];if(!r)throw Error(`Tag ${t} not found`);return r}return n.find(t=>t.identify?.(e)&&!t.format)}function ot(e,t,n){if(Pe(e)&&(e=e.contents),G(e))return e;if(H(e)){let t=n.schema[ke].createNode?.(n.schema,null,n);return t.items.push(e),t}(e instanceof String||e instanceof Number||e instanceof Boolean||typeof BigInt<`u`&&e instanceof BigInt)&&(e=e.valueOf());let{aliasDuplicateObjects:r,onAnchor:i,onTagObj:a,schema:o,sourceObjects:s}=n,c;if(r&&e&&typeof e==`object`){if(c=s.get(e),c)return c.anchor??(c.anchor=i(e)),new tt(c.anchor);c={anchor:null,node:null},s.set(e,c)}t?.startsWith(`!!`)&&(t=it+t.slice(2));let l=at(e,t,o.tags);if(!l){if(e&&typeof e.toJSON==`function`&&(e=e.toJSON()),!e||typeof e!=`object`){let t=new q(e);return c&&(c.node=t),t}l=e instanceof Map?o[ke]:Symbol.iterator in Object(e)?o[Me]:o[ke]}a&&(a(l),delete n.onTagObj);let u=l?.createNode?l.createNode(n.schema,e,n):typeof l?.nodeClass?.from==`function`?l.nodeClass.from(n.schema,e,n):new q(e);return t?u.tag=t:l.default||(u.tag=l.tag),c&&(c.node=u),u}function st(e,t,n){let r=n;for(let e=t.length-1;e>=0;--e){let n=t[e];if(typeof n==`number`&&Number.isInteger(n)&&n>=0){let e=[];e[n]=r,r=e}else r=new Map([[n,r]])}return ot(r,void 0,{aliasDuplicateObjects:!1,keepUndefined:!1,onAnchor:()=>{throw Error(`This should not happen, please report a bug.`)},schema:e,sourceObjects:new Map})}var ct=e=>e==null||typeof e==`object`&&!!e[Symbol.iterator]().next().done,lt=class extends et{constructor(e,t){super(e),Object.defineProperty(this,"schema",{value:t,configurable:!0,enumerable:!1,writable:!0})}clone(e){let t=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return e&&(t.schema=e),t.items=t.items.map(t=>G(t)||H(t)?t.clone(e):t),this.range&&(t.range=this.range.slice()),t}addIn(e,t){if(ct(e))this.add(t);else{let[n,...r]=e,i=this.get(n,!0);if(W(i))i.addIn(r,t);else if(i===void 0&&this.schema)this.set(n,st(this.schema,r,t));else throw Error(`Expected YAML collection at ${n}. Remaining path: ${r}`)}}deleteIn(e){let[t,...n]=e;if(n.length===0)return this.delete(t);let r=this.get(t,!0);if(W(r))return r.deleteIn(n);throw Error(`Expected YAML collection at ${t}. Remaining path: ${n}`)}getIn(e,t){let[n,...r]=e,i=this.get(n,!0);return r.length===0?!t&&U(i)?i.value:i:W(i)?i.getIn(r,t):void 0}hasAllNullValues(e){return this.items.every(t=>{if(!H(t))return!1;let n=t.value;return n==null||e&&U(n)&&n.value==null&&!n.commentBefore&&!n.comment&&!n.tag})}hasIn(e){let[t,...n]=e;if(n.length===0)return this.has(t);let r=this.get(t,!0);return W(r)?r.hasIn(n):!1}setIn(e,t){let[n,...r]=e;if(r.length===0)this.set(n,t);else{let e=this.get(n,!0);if(W(e))e.setIn(r,t);else if(e===void 0&&this.schema)this.set(n,st(this.schema,r,t));else throw Error(`Expected YAML collection at ${n}. Remaining path: ${r}`)}}},ut=e=>e.replace(/^(?!$)(?: $)?/gm,`#`);function J(e,t){return/^\n+$/.test(e)?e.substring(1):t?e.replace(/^(?! *$)/gm,t):e}var dt=(e,t,n)=>e.endsWith(`
`)?J(n,t):n.includes(`
`)?`
`+J(n,t):(e.endsWith(` `)?``:` `)+n,ft=`flow`,pt=`block`,mt=`quoted`;function ht(e,t,n=`flow`,{indentAtStart:r,lineWidth:i=80,minContentWidth:a=20,onFold:o,onOverflow:s}={}){if(!i||i<0)return e;i<a&&(a=0);let c=Math.max(1+a,1+i-t.length);if(e.length<=c)return e;let l=[],u={},d=i-t.length;typeof r==`number`&&(r>i-Math.max(2,a)?l.push(0):d=i-r);let f,p,m=!1,h=-1,g=-1,_=-1;n===`block`&&(h=gt(e,h,t.length),h!==-1&&(d=h+c));for(let r;r=e[h+=1];){if(n===`quoted`&&r===`\\`){switch(g=h,e[h+1]){case`x`:h+=3;break;case`u`:h+=5;break;case`U`:h+=9;break;default:h+=1}_=h}if(r===`
`)n===`block`&&(h=gt(e,h,t.length)),d=h+t.length+c,f=void 0;else{if(r===` `&&p&&p!==` `&&p!==`
`&&p!==`	`){let t=e[h+1];t&&t!==` `&&t!==`
`&&t!==`	`&&(f=h)}if(h>=d){if(f)l.push(f),d=f+c,f=void 0;else if(n===`quoted`){for(;p===` `||p===`	`;)p=r,r=e[h+=1],m=!0;let t=h>_+1?h-2:g-1;if(u[t])return e;l.push(t),u[t]=!0,d=t+c,f=void 0}else m=!0}}p=r}if(m&&s&&s(),l.length===0)return e;o&&o();let v=e.slice(0,l[0]);for(let r=0;r<l.length;++r){let i=l[r],a=l[r+1]||e.length;i===0?v=`\n${t}${e.slice(0,a)}`:(n===`quoted`&&u[i]&&(v+=`${e[i]}\\`),v+=`\n${t}${e.slice(i+1,a)}`)}return v}function gt(e,t,n){let r=t,i=t+1,a=e[i];for(;a===` `||a===`	`;)if(t<i+n)a=e[++t];else{do a=e[++t];while(a&&a!==`
`);r=t,i=t+1,a=e[i]}return r}var _t=(e,t)=>({indentAtStart:t?e.indent.length:e.indentAtStart,lineWidth:e.options.lineWidth,minContentWidth:e.options.minContentWidth}),vt=e=>/^(%|---|\.\.\.)/m.test(e);function yt(e,t,n){if(!t||t<0)return!1;let r=t-n,i=e.length;if(i<=r)return!1;for(let t=0,n=0;t<i;++t)if(e[t]===`
`){if(t-n>r)return!0;if(n=t+1,i-n<=r)return!1}return!0}function bt(e,t){let n=JSON.stringify(e);if(t.options.doubleQuotedAsJSON)return n;let{implicitKey:r}=t,i=t.options.doubleQuotedMinMultiLineLength,a=t.indent||(vt(e)?`  `:``),o=``,s=0;for(let e=0,t=n[e];t;t=n[++e])if(t===` `&&n[e+1]===`\\`&&n[e+2]===`n`&&(o+=n.slice(s,e)+`\\ `,e+=1,s=e,t=`\\`),t===`\\`)switch(n[e+1]){case`u`:{o+=n.slice(s,e);let t=n.substr(e+2,4);switch(t){case`0000`:o+=`\\0`;break;case`0007`:o+=`\\a`;break;case`000b`:o+=`\\v`;break;case`001b`:o+=`\\e`;break;case`0085`:o+=`\\N`;break;case`00a0`:o+=`\\_`;break;case`2028`:o+=`\\L`;break;case`2029`:o+=`\\P`;break;default:t.substr(0,2)===`00`?o+=`\\x`+t.substr(2):o+=n.substr(e,6)}e+=5,s=e+1}break;case`n`:if(r||n[e+2]===`"`||n.length<i)e+=1;else{for(o+=n.slice(s,e)+`

`;n[e+2]===`\\`&&n[e+3]===`n`&&n[e+4]!==`"`;)o+=`
`,e+=2;o+=a,n[e+2]===` `&&(o+=`\\`),e+=1,s=e+1}break;default:e+=1}return o=s?o+n.slice(s):n,r?o:ht(o,a,mt,_t(t,!1))}function xt(e,t){if(t.options.singleQuote===!1||t.implicitKey&&e.includes(`
`)||/[ \t]\n|\n[ \t]/.test(e))return bt(e,t);let n=t.indent||(vt(e)?`  `:``),r=`'`+e.replace(/'/g,`''`).replace(/\n+/g,`$&\n${n}`)+`'`;return t.implicitKey?r:ht(r,n,ft,_t(t,!1))}function St(e,t){let{singleQuote:n}=t.options,r;if(n===!1)r=bt;else{let t=e.includes(`"`),i=e.includes(`'`);r=t&&!i?xt:i&&!t?bt:n?xt:bt}return r(e,t)}var Ct;try{Ct=RegExp(`(^|(?<!
))
+(?!
|$)`,`g`)}catch{Ct=/\n+(?!\n|$)/g}function wt({comment:e,type:t,value:n},r,i,a){let{blockQuote:o,commentString:s,lineWidth:c}=r.options;if(!o||/\n[\t ]+$/.test(n))return St(n,r);let l=r.indent||(r.forceBlockIndent||vt(n)?`  `:``),u=o===`literal`?!0:o===`folded`||t===q.BLOCK_FOLDED?!1:t===q.BLOCK_LITERAL||!yt(n,c,l.length);if(!n)return u?`|
`:`>
`;let d,f;for(f=n.length;f>0;--f){let e=n[f-1];if(e!==`
`&&e!==`	`&&e!==` `)break}let p=n.substring(f),m=p.indexOf(`
`);m===-1?d=`-`:n===p||m!==p.length-1?(d=`+`,a&&a()):d=``,p&&=(n=n.slice(0,-p.length),p[p.length-1]===`
`&&(p=p.slice(0,-1)),p.replace(Ct,`$&${l}`));let h=!1,g,_=-1;for(g=0;g<n.length;++g){let e=n[g];if(e===` `)h=!0;else if(e===`
`)_=g;else break}let v=n.substring(0,_<g?_+1:g);v&&=(n=n.substring(v.length),v.replace(/\n+/g,`$&${l}`));let y=(h?l?`2`:`1`:``)+d;if(e&&(y+=` `+s(e.replace(/ ?[\r\n]+/g,` `)),i&&i()),!u){let e=n.replace(/\n+/g,`
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g,`$1$2`).replace(/\n+/g,`$&${l}`),i=!1,a=_t(r,!0);o!==`folded`&&t!==q.BLOCK_FOLDED&&(a.onOverflow=()=>{i=!0});let s=ht(`${v}${e}${p}`,l,pt,a);if(!i)return`>${y}\n${l}${s}`}return n=n.replace(/\n+/g,`$&${l}`),`|${y}\n${l}${v}${n}${p}`}function Tt(e,t,n,r){let{type:i,value:a}=e,{actualString:o,implicitKey:s,indent:c,indentStep:l,inFlow:u}=t;if(s&&a.includes(`
`)||u&&/[[\]{},]/.test(a))return St(a,t);if(/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(a))return s||u||!a.includes(`
`)?St(a,t):wt(e,t,n,r);if(!s&&!u&&i!==q.PLAIN&&a.includes(`
`))return wt(e,t,n,r);if(vt(a)){if(c===``)return t.forceBlockIndent=!0,wt(e,t,n,r);if(s&&c===l)return St(a,t)}let d=a.replace(/\n+/g,`$&\n${c}`);if(o){let e=e=>e.default&&e.tag!==`tag:yaml.org,2002:str`&&e.test?.test(d),{compat:n,tags:r}=t.doc.schema;if(r.some(e)||n?.some(e))return St(a,t)}return s?d:ht(d,c,ft,_t(t,!1))}function Et(e,t,n,r){let{implicitKey:i,inFlow:a}=t,o=typeof e.value==`string`?e:Object.assign({},e,{value:String(e.value)}),{type:s}=e;s!==q.QUOTE_DOUBLE&&/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(o.value)&&(s=q.QUOTE_DOUBLE);let c=e=>{switch(e){case q.BLOCK_FOLDED:case q.BLOCK_LITERAL:return i||a?St(o.value,t):wt(o,t,n,r);case q.QUOTE_DOUBLE:return bt(o.value,t);case q.QUOTE_SINGLE:return xt(o.value,t);case q.PLAIN:return Tt(o,t,n,r);default:return null}},l=c(s);if(l===null){let{defaultKeyType:e,defaultStringType:n}=t.options,r=i&&e||n;if(l=c(r),l===null)throw Error(`Unsupported default string type ${r}`)}return l}function Dt(e,t){let n=Object.assign({blockQuote:!0,commentString:ut,defaultKeyType:null,defaultStringType:`PLAIN`,directives:null,doubleQuotedAsJSON:!1,doubleQuotedMinMultiLineLength:40,falseStr:`false`,flowCollectionPadding:!0,indentSeq:!0,lineWidth:80,minContentWidth:20,nullStr:`null`,simpleKeys:!1,singleQuote:null,trailingComma:!1,trueStr:`true`,verifyAliasOrder:!0},e.schema.toStringOptions,t),r;switch(n.collectionStyle){case`block`:r=!1;break;case`flow`:r=!0;break;default:r=null}return{anchors:new Set,doc:e,flowCollectionPadding:n.flowCollectionPadding?` `:``,indent:``,indentStep:typeof n.indent==`number`?` `.repeat(n.indent):`  `,inFlow:r,options:n}}function Ot(e,t){if(t.tag){let n=e.filter(e=>e.tag===t.tag);if(n.length>0)return n.find(e=>e.format===t.format)??n[0]}let n,r;if(U(t)){r=t.value;let i=e.filter(e=>e.identify?.(r));if(i.length>1){let e=i.filter(e=>e.test);e.length>0&&(i=e)}n=i.find(e=>e.format===t.format)??i.find(e=>!e.format)}else r=t,n=e.find(e=>e.nodeClass&&r instanceof e.nodeClass);if(!n){let e=r?.constructor?.name??(r===null?`null`:typeof r);throw Error(`Tag not resolved for ${e} value`)}return n}function kt(e,t,{anchors:n,doc:r}){if(!r.directives)return``;let i=[],a=(U(e)||W(e))&&e.anchor;a&&Ye(a)&&(n.add(a),i.push(`&${a}`));let o=e.tag??(t.default?null:t.tag);return o&&i.push(r.directives.tagString(o)),i.join(` `)}function At(e,t,n,r){if(H(e))return e.toString(t,n,r);if(Ne(e)){if(t.doc.directives)return e.toString(t);if(t.resolvedAliases?.has(e))throw TypeError(`Cannot stringify circular structure without alias nodes`);t.resolvedAliases?t.resolvedAliases.add(e):t.resolvedAliases=new Set([e]),e=e.resolve(t.doc)}let i,a=G(e)?e:t.doc.createNode(e,{onTagObj:e=>i=e});i??=Ot(t.doc.schema.tags,a);let o=kt(a,i,t);o.length>0&&(t.indentAtStart=(t.indentAtStart??0)+o.length+1);let s=typeof i.stringify==`function`?i.stringify(a,t,n,r):U(a)?Et(a,t,n,r):a.toString(t,n,r);return o?U(a)||s[0]===`{`||s[0]===`[`?`${o} ${s}`:`${o}\n${t.indent}${s}`:s}function jt({key:e,value:t},n,r,i){let{allNullValues:a,doc:o,indent:s,indentStep:c,options:{commentString:l,indentSeq:u,simpleKeys:d}}=n,f=G(e)&&e.comment||null;if(d){if(f)throw Error(`With simple keys, key nodes cannot have comments`);if(W(e)||!G(e)&&typeof e==`object`)throw Error(`With simple keys, collection cannot be used as a key value`)}let p=!d&&(!e||f&&t==null&&!n.inFlow||W(e)||(U(e)?e.type===q.BLOCK_FOLDED||e.type===q.BLOCK_LITERAL:typeof e==`object`));n=Object.assign({},n,{allNullValues:!1,implicitKey:!p&&(d||!a),indent:s+c});let m=!1,h=!1,g=At(e,n,()=>m=!0,()=>h=!0);if(!p&&!n.inFlow&&g.length>1024){if(d)throw Error(`With simple keys, single line scalar must not span more than 1024 characters`);p=!0}if(n.inFlow){if(a||t==null)return m&&r&&r(),g===``?`?`:p?`? ${g}`:g}else if(a&&!d||t==null&&p)return g=`? ${g}`,f&&!m?g+=dt(g,n.indent,l(f)):h&&i&&i(),g;m&&(f=null),p?(f&&(g+=dt(g,n.indent,l(f))),g=`? ${g}\n${s}:`):(g=`${g}:`,f&&(g+=dt(g,n.indent,l(f))));let _,v,y;G(t)?(_=!!t.spaceBefore,v=t.commentBefore,y=t.comment):(_=!1,v=null,y=null,t&&typeof t==`object`&&(t=o.createNode(t))),n.implicitKey=!1,!p&&!f&&U(t)&&(n.indentAtStart=g.length+1),h=!1,!u&&c.length>=2&&!n.inFlow&&!p&&Ie(t)&&!t.flow&&!t.tag&&!t.anchor&&(n.indent=n.indent.substring(2));let b=!1,x=At(t,n,()=>b=!0,()=>h=!0),S=` `;if(f||_||v){if(S=_?`
`:``,v){let e=l(v);S+=`\n${J(e,n.indent)}`}x===``&&!n.inFlow?S===`
`&&y&&(S=`

`):S+=`\n${n.indent}`}else if(!p&&W(t)){let e=x[0],r=x.indexOf(`
`),i=r!==-1,a=n.inFlow??t.flow??t.items.length===0;if(i||!a){let t=!1;if(i&&(e===`&`||e===`!`)){let n=x.indexOf(` `);e===`&`&&n!==-1&&n<r&&x[n+1]===`!`&&(n=x.indexOf(` `,n+1)),(n===-1||r<n)&&(t=!0)}t||(S=`\n${n.indent}`)}}else(x===``||x[0]===`
`)&&(S=``);return g+=S+x,n.inFlow?b&&r&&r():y&&!b?g+=dt(g,n.indent,l(y)):h&&i&&i(),g}function Mt(e,t){(e===`debug`||e===`warn`)&&console.warn(t)}var Nt=`<<`,Y={identify:e=>e===Nt||typeof e==`symbol`&&e.description===Nt,default:`key`,tag:`tag:yaml.org,2002:merge`,test:/^<<$/,resolve:()=>Object.assign(new q(Symbol(Nt)),{addToJSMap:Ft}),stringify:()=>Nt},Pt=(e,t)=>(Y.identify(t)||U(t)&&(!t.type||t.type===q.PLAIN)&&Y.identify(t.value))&&e?.doc.schema.tags.some(e=>e.tag===Y.tag&&e.default);function Ft(e,t,n){let r=Lt(e,n);if(Ie(r))for(let n of r.items)It(e,t,n);else if(Array.isArray(r))for(let n of r)It(e,t,n);else It(e,t,r)}function It(e,t,n){let r=Lt(e,n);if(!Fe(r))throw Error(`Merge sources must be maps or map aliases`);let i=r.toJSON(null,e,Map);for(let[e,n]of i)t instanceof Map?t.has(e)||t.set(e,n):t instanceof Set?t.add(e):Object.prototype.hasOwnProperty.call(t,e)||Object.defineProperty(t,e,{value:n,writable:!0,enumerable:!0,configurable:!0});return t}function Lt(e,t){return e&&Ne(t)?t.resolve(e.doc,e):t}function Rt(e,t,{key:n,value:r}){if(G(n)&&n.addToJSMap)n.addToJSMap(e,t,r);else if(Pt(e,n))Ft(e,t,r);else{let i=K(n,``,e);if(t instanceof Map)t.set(i,K(r,i,e));else if(t instanceof Set)t.add(i);else{let a=zt(n,i,e),o=K(r,a,e);a in t?Object.defineProperty(t,a,{value:o,writable:!0,enumerable:!0,configurable:!0}):t[a]=o}}return t}function zt(e,t,n){if(t===null)return``;if(typeof t!=`object`)return String(t);if(G(e)&&n?.doc){let t=Dt(n.doc,{});t.anchors=new Set;for(let e of n.anchors.keys())t.anchors.add(e.anchor);t.inFlow=!0,t.inStringifyKey=!0;let r=e.toString(t);if(!n.mapKeyWarned){let e=JSON.stringify(r);e.length>40&&(e=e.substring(0,36)+`..."`),Mt(n.doc.options.logLevel,`Keys with collection values will be stringified due to JS Object restrictions: ${e}. Set mapAsMap: true to use object keys.`),n.mapKeyWarned=!0}return r}return JSON.stringify(t)}function Bt(e,t,n){return new X(ot(e,void 0,n),ot(t,void 0,n))}var X=class e{constructor(e,t=null){Object.defineProperty(this,V,{value:Ae}),this.key=e,this.value=t}clone(t){let{key:n,value:r}=this;return G(n)&&(n=n.clone(t)),G(r)&&(r=r.clone(t)),new e(n,r)}toJSON(e,t){return Rt(t,t?.mapAsMap?new Map:{},this)}toString(e,t,n){return e?.doc?jt(this,e,t,n):JSON.stringify(this)}};function Vt(e,t,n){return(t.inFlow??e.flow?Ut:Ht)(e,t,n)}function Ht({comment:e,items:t},n,{blockItemPrefix:r,flowChars:i,itemIndent:a,onChompKeep:o,onComment:s}){let{indent:c,options:{commentString:l}}=n,u=Object.assign({},n,{indent:a,type:null}),d=!1,f=[];for(let e=0;e<t.length;++e){let i=t[e],o=null;if(G(i))!d&&i.spaceBefore&&f.push(``),Wt(n,f,i.commentBefore,d),i.comment&&(o=i.comment);else if(H(i)){let e=G(i.key)?i.key:null;e&&(!d&&e.spaceBefore&&f.push(``),Wt(n,f,e.commentBefore,d))}d=!1;let s=At(i,u,()=>o=null,()=>d=!0);o&&(s+=dt(s,a,l(o))),d&&o&&(d=!1),f.push(r+s)}let p;if(f.length===0)p=i.start+i.end;else{p=f[0];for(let e=1;e<f.length;++e){let t=f[e];p+=t?`\n${c}${t}`:`
`}}return e?(p+=`
`+J(l(e),c),s&&s()):d&&o&&o(),p}function Ut({items:e},t,{flowChars:n,itemIndent:r}){let{indent:i,indentStep:a,flowCollectionPadding:o,options:{commentString:s}}=t;r+=a;let c=Object.assign({},t,{indent:r,inFlow:!0,type:null}),l=!1,u=0,d=[];for(let n=0;n<e.length;++n){let i=e[n],a=null;if(G(i))i.spaceBefore&&d.push(``),Wt(t,d,i.commentBefore,!1),i.comment&&(a=i.comment);else if(H(i)){let e=G(i.key)?i.key:null;e&&(e.spaceBefore&&d.push(``),Wt(t,d,e.commentBefore,!1),e.comment&&(l=!0));let n=G(i.value)?i.value:null;n?(n.comment&&(a=n.comment),n.commentBefore&&(l=!0)):i.value==null&&e?.comment&&(a=e.comment)}a&&(l=!0);let o=At(i,c,()=>a=null);l||=d.length>u||o.includes(`
`),n<e.length-1?o+=`,`:t.options.trailingComma&&(t.options.lineWidth>0&&(l||=d.reduce((e,t)=>e+t.length+2,2)+(o.length+2)>t.options.lineWidth),l&&(o+=`,`)),a&&(o+=dt(o,r,s(a))),d.push(o),u=d.length}let{start:f,end:p}=n;if(d.length===0)return f+p;if(!l){let e=d.reduce((e,t)=>e+t.length+2,2);l=t.options.lineWidth>0&&e>t.options.lineWidth}if(l){let e=f;for(let t of d)e+=t?`\n${a}${i}${t}`:`
`;return`${e}\n${i}${p}`}return`${f}${o}${d.join(` `)}${o}${p}`}function Wt({indent:e,options:{commentString:t}},n,r,i){if(r&&i&&(r=r.replace(/^\n+/,``)),r){let i=J(t(r),e);n.push(i.trimStart())}}function Gt(e,t){let n=U(t)?t.value:t;for(let r of e)if(H(r)&&(r.key===t||r.key===n||U(r.key)&&r.key.value===n))return r}var Kt=class extends lt{static get tagName(){return`tag:yaml.org,2002:map`}constructor(e){super(ke,e),this.items=[]}static from(e,t,n){let{keepUndefined:r,replacer:i}=n,a=new this(e),o=(e,o)=>{if(typeof i==`function`)o=i.call(t,e,o);else if(Array.isArray(i)&&!i.includes(e))return;(o!==void 0||r)&&a.items.push(Bt(e,o,n))};if(t instanceof Map)for(let[e,n]of t)o(e,n);else if(t&&typeof t==`object`)for(let e of Object.keys(t))o(e,t[e]);return typeof e.sortMapEntries==`function`&&a.items.sort(e.sortMapEntries),a}add(e,t){let n;n=H(e)?e:!e||typeof e!=`object`||!(`key`in e)?new X(e,e?.value):new X(e.key,e.value);let r=Gt(this.items,n.key),i=this.schema?.sortMapEntries;if(r){if(!t)throw Error(`Key ${n.key} already set`);U(r.value)&&rt(n.value)?r.value.value=n.value:r.value=n.value}else if(i){let e=this.items.findIndex(e=>i(n,e)<0);e===-1?this.items.push(n):this.items.splice(e,0,n)}else this.items.push(n)}delete(e){let t=Gt(this.items,e);return t?this.items.splice(this.items.indexOf(t),1).length>0:!1}get(e,t){let n=Gt(this.items,e)?.value;return(!t&&U(n)?n.value:n)??void 0}has(e){return!!Gt(this.items,e)}set(e,t){this.add(new X(e,t),!0)}toJSON(e,t,n){let r=n?new n:t?.mapAsMap?new Map:{};t?.onCreate&&t.onCreate(r);for(let e of this.items)Rt(t,r,e);return r}toString(e,t,n){if(!e)return JSON.stringify(this);for(let e of this.items)if(!H(e))throw Error(`Map items must all be pairs; found ${JSON.stringify(e)} instead`);return!e.allNullValues&&this.hasAllNullValues(!1)&&(e=Object.assign({},e,{allNullValues:!0})),Vt(this,e,{blockItemPrefix:``,flowChars:{start:`{`,end:`}`},itemIndent:e.indent||``,onChompKeep:n,onComment:t})}},qt={collection:`map`,default:!0,nodeClass:Kt,tag:`tag:yaml.org,2002:map`,resolve(e,t){return Fe(e)||t(`Expected a mapping for this tag`),e},createNode:(e,t,n)=>Kt.from(e,t,n)},Jt=class extends lt{static get tagName(){return`tag:yaml.org,2002:seq`}constructor(e){super(Me,e),this.items=[]}add(e){this.items.push(e)}delete(e){let t=Yt(e);return typeof t==`number`&&this.items.splice(t,1).length>0}get(e,t){let n=Yt(e);if(typeof n!=`number`)return;let r=this.items[n];return!t&&U(r)?r.value:r}has(e){let t=Yt(e);return typeof t==`number`&&t<this.items.length}set(e,t){let n=Yt(e);if(typeof n!=`number`)throw Error(`Expected a valid index, not ${e}.`);let r=this.items[n];U(r)&&rt(t)?r.value=t:this.items[n]=t}toJSON(e,t){let n=[];t?.onCreate&&t.onCreate(n);let r=0;for(let e of this.items)n.push(K(e,String(r++),t));return n}toString(e,t,n){return e?Vt(this,e,{blockItemPrefix:`- `,flowChars:{start:`[`,end:`]`},itemIndent:(e.indent||``)+`  `,onChompKeep:n,onComment:t}):JSON.stringify(this)}static from(e,t,n){let{replacer:r}=n,i=new this(e);if(t&&Symbol.iterator in Object(t)){let e=0;for(let a of t){if(typeof r==`function`){let n=t instanceof Set?a:String(e++);a=r.call(t,n,a)}i.items.push(ot(a,void 0,n))}}return i}};function Yt(e){let t=U(e)?e.value:e;return t&&typeof t==`string`&&(t=Number(t)),typeof t==`number`&&Number.isInteger(t)&&t>=0?t:null}var Xt={collection:`seq`,default:!0,nodeClass:Jt,tag:`tag:yaml.org,2002:seq`,resolve(e,t){return Ie(e)||t(`Expected a sequence for this tag`),e},createNode:(e,t,n)=>Jt.from(e,t,n)},Zt={identify:e=>typeof e==`string`,default:!0,tag:`tag:yaml.org,2002:str`,resolve:e=>e,stringify(e,t,n,r){return t=Object.assign({actualString:!0},t),Et(e,t,n,r)}},Qt={identify:e=>e==null,createNode:()=>new q(null),default:!0,tag:`tag:yaml.org,2002:null`,test:/^(?:~|[Nn]ull|NULL)?$/,resolve:()=>new q(null),stringify:({source:e},t)=>typeof e==`string`&&Qt.test.test(e)?e:t.options.nullStr},$t={identify:e=>typeof e==`boolean`,default:!0,tag:`tag:yaml.org,2002:bool`,test:/^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,resolve:e=>new q(e[0]===`t`||e[0]===`T`),stringify({source:e,value:t},n){return e&&$t.test.test(e)&&t===(e[0]===`t`||e[0]===`T`)?e:t?n.options.trueStr:n.options.falseStr}};function Z({format:e,minFractionDigits:t,tag:n,value:r}){if(typeof r==`bigint`)return String(r);let i=typeof r==`number`?r:Number(r);if(!isFinite(i))return isNaN(i)?`.nan`:i<0?`-.inf`:`.inf`;let a=Object.is(r,-0)?`-0`:JSON.stringify(r);if(!e&&t&&(!n||n===`tag:yaml.org,2002:float`)&&/^-?\d/.test(a)&&!a.includes(`e`)){let e=a.indexOf(`.`);e<0&&(e=a.length,a+=`.`);let n=t-(a.length-e-1);for(;n-->0;)a+=`0`}return a}var en={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()===`nan`?NaN:e[0]===`-`?-1/0:1/0,stringify:Z},tn={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,format:`EXP`,test:/^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e),stringify(e){let t=Number(e.value);return isFinite(t)?t.toExponential():Z(e)}},nn={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,test:/^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,resolve(e){let t=new q(parseFloat(e)),n=e.indexOf(`.`);return n!==-1&&e[e.length-1]===`0`&&(t.minFractionDigits=e.length-n-1),t},stringify:Z},rn=e=>typeof e==`bigint`||Number.isInteger(e),an=(e,t,n,{intAsBigInt:r})=>r?BigInt(e):parseInt(e.substring(t),n);function on(e,t,n){let{value:r}=e;return rn(r)&&r>=0?n+r.toString(t):Z(e)}var sn={identify:e=>rn(e)&&e>=0,default:!0,tag:`tag:yaml.org,2002:int`,format:`OCT`,test:/^0o[0-7]+$/,resolve:(e,t,n)=>an(e,2,8,n),stringify:e=>on(e,8,`0o`)},cn={identify:rn,default:!0,tag:`tag:yaml.org,2002:int`,test:/^[-+]?[0-9]+$/,resolve:(e,t,n)=>an(e,0,10,n),stringify:Z},ln={identify:e=>rn(e)&&e>=0,default:!0,tag:`tag:yaml.org,2002:int`,format:`HEX`,test:/^0x[0-9a-fA-F]+$/,resolve:(e,t,n)=>an(e,2,16,n),stringify:e=>on(e,16,`0x`)},un=[qt,Xt,Zt,Qt,$t,sn,cn,ln,en,tn,nn];function dn(e){return typeof e==`bigint`||Number.isInteger(e)}var fn=({value:e})=>JSON.stringify(e),pn=[{identify:e=>typeof e==`string`,default:!0,tag:`tag:yaml.org,2002:str`,resolve:e=>e,stringify:fn},{identify:e=>e==null,createNode:()=>new q(null),default:!0,tag:`tag:yaml.org,2002:null`,test:/^null$/,resolve:()=>null,stringify:fn},{identify:e=>typeof e==`boolean`,default:!0,tag:`tag:yaml.org,2002:bool`,test:/^true$|^false$/,resolve:e=>e===`true`,stringify:fn},{identify:dn,default:!0,tag:`tag:yaml.org,2002:int`,test:/^-?(?:0|[1-9][0-9]*)$/,resolve:(e,t,{intAsBigInt:n})=>n?BigInt(e):parseInt(e,10),stringify:({value:e})=>dn(e)?e.toString():JSON.stringify(e)},{identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,test:/^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,resolve:e=>parseFloat(e),stringify:fn}],mn=[qt,Xt].concat(pn,{default:!0,tag:``,test:/^/,resolve(e,t){return t(`Unresolved plain scalar ${JSON.stringify(e)}`),e}}),hn={identify:e=>e instanceof Uint8Array,default:!1,tag:`tag:yaml.org,2002:binary`,resolve(e,t){if(typeof atob==`function`){let t=atob(e.replace(/[\n\r]/g,``)),n=new Uint8Array(t.length);for(let e=0;e<t.length;++e)n[e]=t.charCodeAt(e);return n}return t(`This environment does not support reading binary tags; either Buffer or atob is required`),e},stringify({comment:e,type:t,value:n},r,i,a){if(!n)return``;let o=n,s;if(typeof btoa==`function`){let e=``;for(let t=0;t<o.length;++t)e+=String.fromCharCode(o[t]);s=btoa(e)}else throw Error(`This environment does not support writing binary tags; either Buffer or btoa is required`);if(t??=q.BLOCK_LITERAL,t!==q.QUOTE_DOUBLE){let e=Math.max(r.options.lineWidth-r.indent.length,r.options.minContentWidth),n=Math.ceil(s.length/e),i=Array(n);for(let t=0,r=0;t<n;++t,r+=e)i[t]=s.substr(r,e);s=i.join(t===q.BLOCK_LITERAL?`
`:` `)}return Et({comment:e,type:t,value:s},r,i,a)}};function gn(e,t){if(Ie(e))for(let n=0;n<e.items.length;++n){let r=e.items[n];if(!H(r)){if(Fe(r)){r.items.length>1&&t(`Each pair must have its own sequence indicator`);let e=r.items[0]||new X(new q(null));if(r.commentBefore&&(e.key.commentBefore=e.key.commentBefore?`${r.commentBefore}\n${e.key.commentBefore}`:r.commentBefore),r.comment){let t=e.value??e.key;t.comment=t.comment?`${r.comment}\n${t.comment}`:r.comment}r=e}e.items[n]=H(r)?r:new X(r)}}else t(`Expected a sequence for this tag`);return e}function _n(e,t,n){let{replacer:r}=n,i=new Jt(e);i.tag=`tag:yaml.org,2002:pairs`;let a=0;if(t&&Symbol.iterator in Object(t))for(let e of t){typeof r==`function`&&(e=r.call(t,String(a++),e));let o,s;if(Array.isArray(e)){if(e.length===2)o=e[0],s=e[1];else throw TypeError(`Expected [key, value] tuple: ${e}`)}else if(e&&e instanceof Object){let t=Object.keys(e);if(t.length===1)o=t[0],s=e[o];else throw TypeError(`Expected tuple with one key, not ${t.length} keys`)}else o=e;i.items.push(Bt(o,s,n))}return i}var vn={collection:`seq`,default:!1,tag:`tag:yaml.org,2002:pairs`,resolve:gn,createNode:_n},yn=class e extends Jt{constructor(){super(),this.add=Kt.prototype.add.bind(this),this.delete=Kt.prototype.delete.bind(this),this.get=Kt.prototype.get.bind(this),this.has=Kt.prototype.has.bind(this),this.set=Kt.prototype.set.bind(this),this.tag=e.tag}toJSON(e,t){if(!t)return super.toJSON(e);let n=new Map;t?.onCreate&&t.onCreate(n);for(let e of this.items){let r,i;if(H(e)?(r=K(e.key,``,t),i=K(e.value,r,t)):r=K(e,``,t),n.has(r))throw Error(`Ordered maps must not include duplicate keys`);n.set(r,i)}return n}static from(e,t,n){let r=_n(e,t,n),i=new this;return i.items=r.items,i}};yn.tag=`tag:yaml.org,2002:omap`;var bn={collection:`seq`,identify:e=>e instanceof Map,nodeClass:yn,default:!1,tag:`tag:yaml.org,2002:omap`,resolve(e,t){let n=gn(e,t),r=[];for(let{key:e}of n.items)U(e)&&(r.includes(e.value)?t(`Ordered maps must not include duplicate keys: ${e.value}`):r.push(e.value));return Object.assign(new yn,n)},createNode:(e,t,n)=>yn.from(e,t,n)};function xn({value:e,source:t},n){return t&&(e?Sn:Cn).test.test(t)?t:e?n.options.trueStr:n.options.falseStr}var Sn={identify:e=>e===!0,default:!0,tag:`tag:yaml.org,2002:bool`,test:/^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,resolve:()=>new q(!0),stringify:xn},Cn={identify:e=>e===!1,default:!0,tag:`tag:yaml.org,2002:bool`,test:/^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,resolve:()=>new q(!1),stringify:xn},wn={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()===`nan`?NaN:e[0]===`-`?-1/0:1/0,stringify:Z},Tn={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,format:`EXP`,test:/^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e.replace(/_/g,``)),stringify(e){let t=Number(e.value);return isFinite(t)?t.toExponential():Z(e)}},En={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,test:/^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,resolve(e){let t=new q(parseFloat(e.replace(/_/g,``))),n=e.indexOf(`.`);if(n!==-1){let r=e.substring(n+1).replace(/_/g,``);r[r.length-1]===`0`&&(t.minFractionDigits=r.length)}return t},stringify:Z},Dn=e=>typeof e==`bigint`||Number.isInteger(e);function On(e,t,n,{intAsBigInt:r}){let i=e[0];if((i===`-`||i===`+`)&&(t+=1),e=e.substring(t).replace(/_/g,``),r){switch(n){case 2:e=`0b${e}`;break;case 8:e=`0o${e}`;break;case 16:e=`0x${e}`}let t=BigInt(e);return i===`-`?BigInt(-1)*t:t}let a=parseInt(e,n);return i===`-`?-1*a:a}function kn(e,t,n){let{value:r}=e;if(Dn(r)){let e=r.toString(t);return r<0?`-`+n+e.substr(1):n+e}return Z(e)}var An={identify:Dn,default:!0,tag:`tag:yaml.org,2002:int`,format:`BIN`,test:/^[-+]?0b[0-1_]+$/,resolve:(e,t,n)=>On(e,2,2,n),stringify:e=>kn(e,2,`0b`)},jn={identify:Dn,default:!0,tag:`tag:yaml.org,2002:int`,format:`OCT`,test:/^[-+]?0[0-7_]+$/,resolve:(e,t,n)=>On(e,1,8,n),stringify:e=>kn(e,8,`0`)},Mn={identify:Dn,default:!0,tag:`tag:yaml.org,2002:int`,test:/^[-+]?[0-9][0-9_]*$/,resolve:(e,t,n)=>On(e,0,10,n),stringify:Z},Nn={identify:Dn,default:!0,tag:`tag:yaml.org,2002:int`,format:`HEX`,test:/^[-+]?0x[0-9a-fA-F_]+$/,resolve:(e,t,n)=>On(e,2,16,n),stringify:e=>kn(e,16,`0x`)},Pn=class e extends Kt{constructor(t){super(t),this.tag=e.tag}add(e){let t;t=H(e)?e:e&&typeof e==`object`&&`key`in e&&`value`in e&&e.value===null?new X(e.key,null):new X(e,null),Gt(this.items,t.key)||this.items.push(t)}get(e,t){let n=Gt(this.items,e);return!t&&H(n)?U(n.key)?n.key.value:n.key:n}set(e,t){if(typeof t!=`boolean`)throw Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof t}`);let n=Gt(this.items,e);n&&!t?this.items.splice(this.items.indexOf(n),1):!n&&t&&this.items.push(new X(e))}toJSON(e,t){return super.toJSON(e,t,Set)}toString(e,t,n){if(!e)return JSON.stringify(this);if(this.hasAllNullValues(!0))return super.toString(Object.assign({},e,{allNullValues:!0}),t,n);throw Error(`Set items must all have null values`)}static from(e,t,n){let{replacer:r}=n,i=new this(e);if(t&&Symbol.iterator in Object(t))for(let e of t)typeof r==`function`&&(e=r.call(t,e,e)),i.items.push(Bt(e,null,n));return i}};Pn.tag=`tag:yaml.org,2002:set`;var Fn={collection:`map`,identify:e=>e instanceof Set,nodeClass:Pn,default:!1,tag:`tag:yaml.org,2002:set`,createNode:(e,t,n)=>Pn.from(e,t,n),resolve(e,t){if(Fe(e)){if(e.hasAllNullValues(!0))return Object.assign(new Pn,e);t(`Set items must all have null values`)}else t(`Expected a mapping for this tag`);return e}};function In(e,t){let n=e[0],r=n===`-`||n===`+`?e.substring(1):e,i=e=>t?BigInt(e):Number(e),a=r.replace(/_/g,``).split(`:`).reduce((e,t)=>e*i(60)+i(t),i(0));return n===`-`?i(-1)*a:a}function Ln(e){let{value:t}=e,n=e=>e;if(typeof t==`bigint`)n=e=>BigInt(e);else if(isNaN(t)||!isFinite(t))return Z(e);let r=``;t<0&&(r=`-`,t*=n(-1));let i=n(60),a=[t%i];return t<60?a.unshift(0):(t=(t-a[0])/i,a.unshift(t%i),t>=60&&(t=(t-a[0])/i,a.unshift(t))),r+a.map(e=>String(e).padStart(2,`0`)).join(`:`).replace(/000000\d*$/,``)}var Rn={identify:e=>typeof e==`bigint`||Number.isInteger(e),default:!0,tag:`tag:yaml.org,2002:int`,format:`TIME`,test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,resolve:(e,t,{intAsBigInt:n})=>In(e,n),stringify:Ln},zn={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,format:`TIME`,test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,resolve:e=>In(e,!1),stringify:Ln},Bn={identify:e=>e instanceof Date,default:!0,tag:`tag:yaml.org,2002:timestamp`,test:RegExp(`^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$`),resolve(e){let t=e.match(Bn.test);if(!t)throw Error(`!!timestamp expects a date, starting with yyyy-mm-dd`);let[,n,r,i,a,o,s]=t.map(Number),c=t[7]?Number((t[7]+`00`).substr(1,3)):0,l=Date.UTC(n,r-1,i,a||0,o||0,s||0,c),u=t[8];if(u&&u!==`Z`){let e=In(u,!1);Math.abs(e)<30&&(e*=60),l-=6e4*e}return new Date(l)},stringify:({value:e})=>e?.toISOString().replace(/(T00:00:00)?\.000Z$/,``)??``},Vn=[qt,Xt,Zt,Qt,Sn,Cn,An,jn,Mn,Nn,wn,Tn,En,hn,Y,bn,vn,Fn,Rn,zn,Bn],Hn=new Map([[`core`,un],[`failsafe`,[qt,Xt,Zt]],[`json`,mn],[`yaml11`,Vn],[`yaml-1.1`,Vn]]),Un={binary:hn,bool:$t,float:nn,floatExp:tn,floatNaN:en,floatTime:zn,int:cn,intHex:ln,intOct:sn,intTime:Rn,map:qt,merge:Y,null:Qt,omap:bn,pairs:vn,seq:Xt,set:Fn,timestamp:Bn},Wn={"tag:yaml.org,2002:binary":hn,"tag:yaml.org,2002:merge":Y,"tag:yaml.org,2002:omap":bn,"tag:yaml.org,2002:pairs":vn,"tag:yaml.org,2002:set":Fn,"tag:yaml.org,2002:timestamp":Bn};function Gn(e,t,n){let r=Hn.get(t);if(r&&!e)return n&&!r.includes(Y)?r.concat(Y):r.slice();let i=r;if(!i){if(Array.isArray(e))i=[];else{let e=Array.from(Hn.keys()).filter(e=>e!==`yaml11`).map(e=>JSON.stringify(e)).join(`, `);throw Error(`Unknown schema "${t}"; use one of ${e} or define customTags array`)}}if(Array.isArray(e))for(let t of e)i=i.concat(t);else typeof e==`function`&&(i=e(i.slice()));return n&&(i=i.concat(Y)),i.reduce((e,t)=>{let n=typeof t==`string`?Un[t]:t;if(!n){let e=JSON.stringify(t),n=Object.keys(Un).map(e=>JSON.stringify(e)).join(`, `);throw Error(`Unknown custom tag ${e}; use one of ${n}`)}return e.includes(n)||e.push(n),e},[])}var Kn=(e,t)=>e.key<t.key?-1:+(e.key>t.key),qn=class e{constructor({compat:e,customTags:t,merge:n,resolveKnownTags:r,schema:i,sortMapEntries:a,toStringDefaults:o}){this.compat=Array.isArray(e)?Gn(e,`compat`):e?Gn(null,e):null,this.name=typeof i==`string`&&i||`core`,this.knownTags=r?Wn:{},this.tags=Gn(t,this.name,n),this.toStringOptions=o??null,Object.defineProperty(this,ke,{value:qt}),Object.defineProperty(this,je,{value:Zt}),Object.defineProperty(this,Me,{value:Xt}),this.sortMapEntries=typeof a==`function`?a:a===!0?Kn:null}clone(){let t=Object.create(e.prototype,Object.getOwnPropertyDescriptors(this));return t.tags=this.tags.slice(),t}};function Jn(e,t){let n=[],r=t.directives===!0;if(t.directives!==!1&&e.directives){let t=e.directives.toString(e);t?(n.push(t),r=!0):e.directives.docStart&&(r=!0)}r&&n.push(`---`);let i=Dt(e,t),{commentString:a}=i.options;if(e.commentBefore){n.length!==1&&n.unshift(``);let t=a(e.commentBefore);n.unshift(J(t,``))}let o=!1,s=null;if(e.contents){if(G(e.contents)){if(e.contents.spaceBefore&&r&&n.push(``),e.contents.commentBefore){let t=a(e.contents.commentBefore);n.push(J(t,``))}i.forceBlockIndent=!!e.comment,s=e.contents.comment}let t=s?void 0:()=>o=!0,c=At(e.contents,i,()=>s=null,t);s&&(c+=dt(c,``,a(s))),(c[0]===`|`||c[0]===`>`)&&n[n.length-1]===`---`?n[n.length-1]=`--- ${c}`:n.push(c)}else n.push(At(e.contents,i));if(e.directives?.docEnd){if(e.comment){let t=a(e.comment);t.includes(`
`)?(n.push(`...`),n.push(J(t,``))):n.push(`... ${t}`)}else n.push(`...`)}else{let t=e.comment;t&&o&&(t=t.replace(/^\n+/,``)),t&&((!o||s)&&n[n.length-1]!==``&&n.push(``),n.push(J(a(t),``)))}return n.join(`
`)+`
`}var Yn=class e{constructor(e,t,n){this.commentBefore=null,this.comment=null,this.errors=[],this.warnings=[],Object.defineProperty(this,V,{value:Oe});let r=null;typeof t==`function`||Array.isArray(t)?r=t:n===void 0&&t&&(n=t,t=void 0);let i=Object.assign({intAsBigInt:!1,keepSourceTokens:!1,logLevel:`warn`,prettyErrors:!0,strict:!0,stringKeys:!1,uniqueKeys:!0,version:`1.2`},n);this.options=i;let{version:a}=i;n?._directives?(this.directives=n._directives.atDocument(),this.directives.yaml.explicit&&(a=this.directives.yaml.version)):this.directives=new Je({version:a}),this.setSchema(a,n),this.contents=e===void 0?null:this.createNode(e,r,n)}clone(){let t=Object.create(e.prototype,{[V]:{value:Oe}});return t.commentBefore=this.commentBefore,t.comment=this.comment,t.errors=this.errors.slice(),t.warnings=this.warnings.slice(),t.options=Object.assign({},this.options),this.directives&&(t.directives=this.directives.clone()),t.schema=this.schema.clone(),t.contents=G(this.contents)?this.contents.clone(t.schema):this.contents,this.range&&(t.range=this.range.slice()),t}add(e){Xn(this.contents)&&this.contents.add(e)}addIn(e,t){Xn(this.contents)&&this.contents.addIn(e,t)}createAlias(e,t){if(!e.anchor){let n=Xe(this);e.anchor=!t||n.has(t)?Ze(t||`a`,n):t}return new tt(e.anchor)}createNode(e,t,n){let r;if(typeof t==`function`)e=t.call({"":e},``,e),r=t;else if(Array.isArray(t)){let e=t.filter(e=>typeof e==`number`||e instanceof String||e instanceof Number).map(String);e.length>0&&(t=t.concat(e)),r=t}else n===void 0&&t&&(n=t,t=void 0);let{aliasDuplicateObjects:i,anchorPrefix:a,flow:o,keepUndefined:s,onTagObj:c,tag:l}=n??{},{onAnchor:u,setAnchors:d,sourceObjects:f}=Qe(this,a||`a`),p={aliasDuplicateObjects:i??!0,keepUndefined:s??!1,onAnchor:u,onTagObj:c,replacer:r,schema:this.schema,sourceObjects:f},m=ot(e,l,p);return o&&W(m)&&(m.flow=!0),d(),m}createPair(e,t,n={}){return new X(this.createNode(e,null,n),this.createNode(t,null,n))}delete(e){return Xn(this.contents)?this.contents.delete(e):!1}deleteIn(e){return ct(e)?this.contents!=null&&(this.contents=null,!0):Xn(this.contents)?this.contents.deleteIn(e):!1}get(e,t){return W(this.contents)?this.contents.get(e,t):void 0}getIn(e,t){return ct(e)?!t&&U(this.contents)?this.contents.value:this.contents:W(this.contents)?this.contents.getIn(e,t):void 0}has(e){return W(this.contents)?this.contents.has(e):!1}hasIn(e){return ct(e)?this.contents!==void 0:W(this.contents)?this.contents.hasIn(e):!1}set(e,t){this.contents==null?this.contents=st(this.schema,[e],t):Xn(this.contents)&&this.contents.set(e,t)}setIn(e,t){ct(e)?this.contents=t:this.contents==null?this.contents=st(this.schema,Array.from(e),t):Xn(this.contents)&&this.contents.setIn(e,t)}setSchema(e,t={}){typeof e==`number`&&(e=String(e));let n;switch(e){case`1.1`:this.directives?this.directives.yaml.version=`1.1`:this.directives=new Je({version:`1.1`}),n={resolveKnownTags:!1,schema:`yaml-1.1`};break;case`1.2`:case`next`:this.directives?this.directives.yaml.version=e:this.directives=new Je({version:e}),n={resolveKnownTags:!0,schema:`core`};break;case null:this.directives&&delete this.directives,n=null;break;default:{let t=JSON.stringify(e);throw Error(`Expected '1.1', '1.2' or null as first argument, but found: ${t}`)}}if(t.schema instanceof Object)this.schema=t.schema;else if(n)this.schema=new qn(Object.assign(n,t));else throw Error(`With a null YAML version, the { schema: Schema } option is required`)}toJS({json:e,jsonArg:t,mapAsMap:n,maxAliasCount:r,onAnchor:i,reviver:a}={}){let o={anchors:new Map,doc:this,keep:!e,mapAsMap:n===!0,mapKeyWarned:!1,maxAliasCount:typeof r==`number`?r:100},s=K(this.contents,t??``,o);if(typeof i==`function`)for(let{count:e,res:t}of o.anchors.values())i(t,e);return typeof a==`function`?$e(a,{"":s},``,s):s}toJSON(e,t){return this.toJS({json:!0,jsonArg:e,mapAsMap:!1,onAnchor:t})}toString(e={}){if(this.errors.length>0)throw Error(`Document with errors cannot be stringified`);if(`indent`in e&&(!Number.isInteger(e.indent)||Number(e.indent)<=0)){let t=JSON.stringify(e.indent);throw Error(`"indent" option must be a positive integer, not ${t}`)}return Jn(this,e)}};function Xn(e){if(W(e))return!0;throw Error(`Expected a YAML collection as document contents`)}var Zn=Symbol(`break visit`),Qn=Symbol(`skip children`),$n=Symbol(`remove item`);function er(e,t){`type`in e&&e.type===`document`&&(e={start:e.start,value:e.value}),tr(Object.freeze([]),e,t)}er.BREAK=Zn,er.SKIP=Qn,er.REMOVE=$n,er.itemAtPath=(e,t)=>{let n=e;for(let[e,r]of t){let t=n?.[e];if(t&&`items`in t)n=t.items[r];else return}return n},er.parentCollection=(e,t)=>{let n=er.itemAtPath(e,t.slice(0,-1)),r=t[t.length-1][0],i=n?.[r];if(i&&`items`in i)return i;throw Error(`Parent collection not found`)};function tr(e,t,n){let r=n(t,e);if(typeof r==`symbol`)return r;for(let i of[`key`,`value`]){let a=t[i];if(a&&`items`in a){for(let t=0;t<a.items.length;++t){let r=tr(Object.freeze(e.concat([[i,t]])),a.items[t],n);if(typeof r==`number`)t=r-1;else if(r===Zn)return Zn;else r===$n&&(a.items.splice(t,1),--t)}typeof r==`function`&&i===`key`&&(r=r(t,e))}}return typeof r==`function`?r(t,e):r}function nr(e,t,n){let r=null;if(typeof t==`function`||Array.isArray(t)?r=t:n===void 0&&t&&(n=t),typeof n==`string`&&(n=n.length),typeof n==`number`){let e=Math.round(n);n=e<1?void 0:e>8?{indent:8}:{indent:e}}if(e===void 0){let{keepUndefined:e}=n??t??{};if(!e)return}return Pe(e)&&!r?e.toString(n):new Yn(e,r,n).toString(n)}var rr=/\{\{\s*([^{}]+?)\s*\}\}/g;function ir(e){let t={item:[],sample:[],other:[]};for(let n of e.matchAll(rr)){let e=n[1].trim();e.startsWith(`item.`)?t.item.push(e.slice(5)):e.startsWith(`sample.`)?t.sample.push(e.slice(7)):t.other.push(e)}return t}function ar(e){return e.replace(rr,(e,t)=>{let n=t.trim();return n.startsWith(`item.`)?`{{ ${n.slice(5)} }}`:`{{ ${n} }}`})}function or(e){let t=[];return{text:e.replace(rr,(e,n)=>{let r=n.trim();return r.startsWith(`item.`)?`{{ ${r.slice(5)} }}`:r===`sample.output_text`?`{{ output }}`:r.startsWith(`sample.output_json`)||r.startsWith(`sample.`)?(t.push(r),`{{ output }}`):`{{ ${r} }}`}),unsupported:t}}function sr(e,t){return e.reduce((e,t)=>`${e}?.[${JSON.stringify(t)}]`,t)}function cr(e){let t=[],n=[],r=0;for(let i of e.matchAll(rr)){let a=i.index??0;a>r&&n.push(JSON.stringify(e.slice(r,a)));let o=i[1].trim();if(o.startsWith(`item.`))n.push(`__s(${sr(o.slice(5).split(`.`),`context.vars`)})`);else if(o===`sample.output_text`)n.push(`__s(output)`);else if(o.startsWith(`sample.output_json`)){let e=o.slice(18).replace(/^\./,``),t=e?e.split(`.`):[];n.push(`__s(${sr(t,`__json(output)`)})`)}else t.push(o),n.push(JSON.stringify(i[0]));r=a+i[0].length}return r<e.length&&n.push(JSON.stringify(e.slice(r))),{expr:n.length?n.join(` + `):`""`,unsupported:t}}var lr=`const __s = (v) => (v === undefined || v === null ? '' : typeof v === 'string' ? v : JSON.stringify(v));
const __json = (v) => { if (v && typeof v === 'object') return v; try { return JSON.parse(String(v)); } catch { return undefined; } };`;function ur(e){return/^\s*\{\{\s*sample\.output_text\s*\}\}\s*$/.test(e)}function dr(e,t=`item`){return e.toLowerCase().replace(/[^a-z0-9]+/g,`-`).replace(/^-+|-+$/g,``).slice(0,48)||t}var fr={numpy:`numpy`,scipy:`scipy`,sympy:`sympy`,pandas:`pandas`,rapidfuzz:`rapidfuzz`,sklearn:`scikit-learn`,rouge_score:`rouge-score`,deepdiff:`deepdiff`,jsonschema:`jsonschema`,pydantic:`pydantic`,yaml:`pyyaml`,nltk:`nltk`,sqlparse:`sqlparse`,rdkit:`rdkit`,skbio:`scikit-bio`,ast_grep_py:`ast-grep-py`},pr=new Set(`json.re.math.typing.collections.itertools.functools.string.statistics.difflib.unicodedata.decimal.fractions.datetime.random.heapq.bisect.copy.dataclasses.enum.operator.textwrap.html.urllib.ast.__future__.abc.numbers.hashlib.base64.csv.io.os.sys.time.itertools`.split(`.`));function mr(){return{usedNames:new Set}}function hr(e,t){let n=dr(t,`grader`).replace(/-/g,`_`),r=n,i=2;for(;e.usedNames.has(r);)r=`${n}_${i++}`;return e.usedNames.add(r),r}function gr(e){if(e==null)return``;if(typeof e==`string`)return e;if(Array.isArray(e))return e.map(gr).filter(Boolean).join(`
`);if(typeof e==`object`){let t=e;if(typeof t.text==`string`)return t.text;if(t.type===`input_image`||t.type===`input_audio`)return`[${t.type} omitted]`}return``}function _r(e,t,n,r){return{name:e,sourceType:t,fidelity:`manual`,assertions:[{type:`javascript`,value:`return { pass: false, score: 0, reason: ${JSON.stringify(`MANUAL MIGRATION REQUIRED (`+e+`): `+n)} };`,metric:e}],files:[],notes:[n,`A deliberately failing placeholder assertion was emitted so this grader cannot silently pass. Replace it.`,"Original grader JSON: `"+JSON.stringify(r).slice(0,600)+"`"]}}function vr(e,t,n={}){return{type:`javascript`,value:`${lr}\n${t}`,metric:e,...n}}function yr(e,t){let n=e.operation??`eq`,r=String(e.input??``),i=String(e.reference??``),a=ir(i),o={eq:`equals`,ne:`not-equals`,neq:`not-equals`,like:`contains`,ilike:`icontains`},s=[];if(!(n in o))return _r(t,`string_check`,`Unknown string_check operation "${n}".`,e);if(n===`like`&&s.push("`like` is documented in the Graders guide as case-sensitive containment, so it maps to `contains`. It is not SQL LIKE with % wildcards; if your eval relied on wildcards, review it."),ur(r)&&a.sample.length===0&&a.other.length===0)return{name:t,sourceType:`string_check`,fidelity:`exact`,assertions:[{type:o[n],value:ar(i),metric:t}],files:[],notes:s};let c=cr(r),l=cr(i),u=[...c.unsupported,...l.unsupported];return u.length?_r(t,`string_check`,`Template variables not supported: ${u.join(`, `)}.`,e):(s.push("Input/reference are not the simple `{{sample.output_text}}` vs `{{item.x}}` shape, so a JavaScript assertion reproduces the comparison exactly."),{name:t,sourceType:`string_check`,fidelity:`exact`,assertions:[vr(t,`const a = ${c.expr};\nconst b = ${l.expr};\nconst pass = ${{eq:`a === b`,ne:`a !== b`,neq:`a !== b`,like:`a.includes(b)`,ilike:`a.toLowerCase().includes(b.toLowerCase())`}[n]};\nreturn { pass, score: pass ? 1 : 0, reason: ${JSON.stringify(`string_check ${n}`)} };`)],files:[],notes:s})}var br=`const tok = (s) => (s.toLowerCase().match(/[a-z0-9]+/g) || []);
const grams = (t, n) => { const m = new Map(); for (let i = 0; i + n <= t.length; i++) { const k = t.slice(i, i + n).join(' '); m.set(k, (m.get(k) || 0) + 1); } return m; };
const ca = tok(a), cb = tok(b);
const ga = grams(ca, N), gb = grams(cb, N);
let overlap = 0; for (const [k, v] of ga) overlap += Math.min(v, gb.get(k) || 0);
const na = Math.max(ca.length - N + 1, 0), nb = Math.max(cb.length - N + 1, 0);
const p = na ? overlap / na : 0, r = nb ? overlap / nb : 0;
const score = p + r ? (2 * p * r) / (p + r) : 0;`,xr=`const lev = (x, y) => { const m = x.length, n = y.length; let prev = Array.from({ length: n + 1 }, (_, j) => j); for (let i = 1; i <= m; i++) { const cur = [i]; for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (x[i - 1] === y[j - 1] ? 0 : 1)); prev = cur; } return prev[n]; };
const score = 1 - lev(a, b) / (Math.max(a.length, b.length) || 1);`;function Sr(e,t){let n=e.evaluation_metric??`fuzzy_match`,r=String(e.input??`{{ sample.output_text }}`),i=String(e.reference??``),a=typeof e.pass_threshold==`number`?e.pass_threshold:.5,o=[],s=ur(r)&&ir(i).sample.length===0,c=(e,n={},r)=>(r&&o.push(r),{name:t,sourceType:`text_similarity`,fidelity:`approximate`,assertions:[{type:e,value:ar(i),threshold:a,metric:t,...n}],files:[],notes:o});switch(n){case`cosine`:if(!s)break;return c(`similar`,{},"OpenAI computes cosine similarity with `text-embedding-3-large`; the config sets promptfoo's embedding provider to the same model, but scores can still differ slightly. Re-baseline.");case`bleu`:if(!s)break;return c(`bleu`,{},`BLEU implementations differ in tokenization and smoothing. Compare scores on your own data before trusting the threshold.`);case`gleu`:if(!s)break;return c(`gleu`,{},`GLEU implementations differ in tokenization. Re-baseline the threshold.`);case`meteor`:if(!s)break;return c(`meteor`,{},`METEOR depends on WordNet/stemming details that differ between implementations. Re-baseline the threshold.`);case`rouge_1`:if(!s)break;return c(`rouge-n`,{},"promptfoo's `rouge-n` is unigram ROUGE-N (F1). Tokenization differs from OpenAI's `rouge-score`; re-baseline.");case`rouge_l`:if(!s)break;return c(`rouge-l`,{},"Tokenization differs from OpenAI's `rouge-score`; re-baseline.");case`fuzzy_match`:case`rouge_2`:case`rouge_3`:case`rouge_4`:case`rouge_5`:{let s=cr(r),c=cr(i),l=[...s.unsupported,...c.unsupported];if(l.length)return _r(t,`text_similarity`,`Template variables not supported: ${l.join(`, `)}.`,e);let u;if(n===`fuzzy_match`)o.push("OpenAI uses `rapidfuzz` (WRatio). This is a normalized Levenshtein ratio on lower-cased, trimmed text: same idea, different numbers. Re-baseline the threshold."),u=`const a = ${s.expr}.toLowerCase().trim();\nconst b = ${c.expr}.toLowerCase().trim();\n${xr}`;else{let e=Number(n.slice(-1));o.push(`promptfoo has no ROUGE-${e} assertion; this is a small F1 over ${e}-grams with simple tokenization. Different from \`rouge-score\`; re-baseline.`),u=`const a = ${s.expr};\nconst b = ${c.expr};\nconst N = ${e};\n${br}`}return u+=`\nreturn { pass: score >= ${a}, score, reason: ${JSON.stringify(n)} + ' ' + score.toFixed(3) + ' (threshold ${a})' };`,{name:t,sourceType:`text_similarity`,fidelity:`approximate`,assertions:[vr(t,u)],files:[],notes:o}}default:return _r(t,`text_similarity`,`Unknown evaluation_metric "${n}".`,e)}return _r(t,`text_similarity`,`\`${n}\` with a non-default input (${JSON.stringify(r)}) needs a custom assertion.`,e)}function Cr(e){let t=[];return{messages:(Array.isArray(e)?e:[]).map(e=>{let n=or(gr(e.content));return t.push(...n.unsupported),{role:e.role===`developer`?`system`:String(e.role??`user`),content:n.text}}),unsupported:t}}function wr(e,t){let n=Array.isArray(e.labels)?e.labels:[],r=Array.isArray(e.passing_labels)?e.passing_labels:[],{messages:i,unsupported:a}=Cr(e.input),o=["LLM-as-a-judge: the original messages are replayed as promptfoo's `rubricPrompt`, with a closing instruction that passes only when the label is in `passing_labels`. Judge behavior can differ from OpenAI's structured-output grader; validate before relying on it."];a.length&&o.push(`Template variables approximated by the full output text: ${[...new Set(a)].join(`, `)}.`),i.push({role:`user`,content:`Choose exactly one label for the content above from: ${JSON.stringify(n)}. Respond ONLY with JSON: {"reason": "<short reason>", "label": "<one label>", "pass": <true if the label is one of ${JSON.stringify(r)}, else false>, "score": <1 if pass else 0>}.`});let s=e.model?`openai:chat:${e.model}`:void 0;return{name:t,sourceType:`label_model`,fidelity:`approximate`,assertions:[{type:`llm-rubric`,value:`Label the output with one of ${JSON.stringify(n)}; pass only for ${JSON.stringify(r)}.`,rubricPrompt:i,...s?{provider:s}:{},metric:t}],files:[],notes:o}}function Tr(e,t){let[n,r]=Array.isArray(e.range)&&e.range.length===2?e.range:[0,1],i=typeof e.pass_threshold==`number`?e.pass_threshold:(n+r)/2,a=r===n?i:(i-n)/(r-n),{messages:o,unsupported:s}=Cr(e.input),c=["LLM-as-a-judge: the original messages are replayed as promptfoo's `rubricPrompt`. OpenAI's score_model also returned reasoning steps in a fixed schema; this asks for a normalized 0-1 score plus a reason. Scores will move; re-baseline the threshold."];typeof e.pass_threshold!=`number`&&c.push(`No pass_threshold in the source grader; defaulted to the midpoint of the range (${i}).`),(n!==0||r!==1)&&c.push(`Score range [${n}, ${r}] is normalized to 0-1; threshold ${i} becomes ${Number(a.toFixed(4))}.`),s.length&&c.push(`Template variables approximated by the full output text: ${[...new Set(s)].join(`, `)}.`),o.push({role:`user`,content:`Score the content above on the range [${n}, ${r}] following the instructions. Respond ONLY with JSON: {"reason": "<short reason>", "raw_score": <number in [${n}, ${r}]>, "score": <raw_score normalized to 0-1 as (raw_score - ${n}) / ${r-n||1}>, "pass": <true if score >= ${Number(a.toFixed(4))}, else false>}.`});let l=e.model?`openai:chat:${e.model}`:void 0;return{name:t,sourceType:`score_model`,fidelity:`approximate`,assertions:[{type:`llm-rubric`,value:`Score the output on [${n}, ${r}]; pass at ${i}.`,threshold:Number(a.toFixed(4)),rubricPrompt:o,...l?{provider:l}:{},metric:t}],files:[],notes:c}}function Er(e,t,n){let r=String(e.source??``),i=typeof e.pass_threshold==`number`?e.pass_threshold:.5,a=[];if(!/def\s+grade\s*\(/.test(r))return _r(t,`python`,"The grader source has no `def grade(sample, item)` function.",e);typeof e.pass_threshold!=`number`&&a.push(`No pass_threshold in the source grader; defaulted to 0.5. Verify.`);let o=/\bsample\s*\[\s*["'](choices|output_tools|output_audio)["']\s*\]|\bsample\.get\(\s*["'](choices|output_tools|output_audio)["']/.test(r),s=new Set;for(let e of r.matchAll(/^\s*(?:from\s+([A-Za-z_][\w]*)(?:\.[\w.]*)?\s+import|import\s+([A-Za-z_][\w]*))/gm)){let t=e[1]??e[2];!pr.has(t)&&fr[t]?s.add(fr[t]):!pr.has(t)&&!fr[t]&&s.add(`${t} (not in OpenAI's grader image list; check it)`)}s.size&&a.push(`Python packages used by this grader: ${[...s].join(`, `)}. Install them in the environment that runs promptfoo (\`pip install ...\`).`),a.push("The original `grade(sample, item)` is kept verbatim. A generated adapter calls it with `sample` built from the model output (`output_text`, and `output_json` if the output parses as JSON) and `item` set to the test vars. OpenAI's grader ran in a network-less sandbox; promptfoo runs it on your machine."),o&&a.push("This grader reads `choices`, `output_tools` or `output_audio`, which the adapter cannot provide. Rewrite those parts by hand.");let c=[``,``,`# ---- promptfoo adapter (generated by openai-exit-kit; the code above is your original grader) ----`,`import json as _json`,`_PASS_THRESHOLD = ${i}`,``,``,`def get_assert(output, context):`,`    _item = dict((context or {}).get('vars') or {})`,`    _text = output if isinstance(output, str) else _json.dumps(output)`,`    _sample = {'output_text': _text, 'output_json': {}, 'output_tools': [], 'choices': [], 'output_audio': {}}`,`    try:`,`        _sample['output_json'] = _json.loads(_text)`,`    except Exception:`,`        pass`,`    try:`,`        _score = float(grade(_sample, _item))`,`    except Exception as exc:  # OpenAI marked errors/invalid floats as 0`,`        return {'pass': False, 'score': 0.0, 'reason': f'grade() failed: {exc}'}`,`    return {'pass': _score >= _PASS_THRESHOLD, 'score': _score, 'reason': f'grade() returned {_score} (threshold {_PASS_THRESHOLD})'}`,``].join(`
`),l=`graders/${n}.py`;return{name:t,sourceType:`python`,fidelity:o?`manual`:`approximate`,assertions:[{type:`python`,value:`file://${l}`,metric:t}],files:[{path:l,content:r.replace(/\s+$/,``)+c}],notes:a}}function Dr(e,t){let n=e.replace(/\s+/g,``);if(!n)return;let r=n.split(/\+(?![^()]*\))/),i={};for(let e of r){let n=e.match(/^(-?\d*\.?\d+)\*([A-Za-z_][\w-]*)$/)??e.match(/^([A-Za-z_][\w-]*)\*(-?\d*\.?\d+)$/),r,a;if(n)/^[A-Za-z_]/.test(n[1])?(a=n[1],r=Number(n[2])):(r=Number(n[1]),a=n[2]);else if(/^[A-Za-z_][\w-]*$/.test(e))a=e,r=1;else return;if(!t.includes(a)||r<0||Number.isNaN(r))return;i[a]=(i[a]??0)+r}return i}function Or(e,t,n){let r=e.graders&&typeof e.graders==`object`?e.graders:{},i=Object.keys(r),a=String(e.calculate_output??``),o=[],s=[],c=[],l=[],u=new Map;for(let e of i){let t=kr({...r[e],name:e},n);l.push(t),u.set(t,e),s.push(...t.files)}let d=Dr(a,i);if(!d){let n=_r(t,`multi`,`calculate_output \`${a}\` is not a simple weighted sum of grader names, so it cannot be mapped to a promptfoo assert-set automatically. The sub-graders were converted individually below.`,e);return n.assertions=[...n.assertions,...l.flatMap(e=>e.assertions)],n.files=s,n.notes.push(...l.map(e=>`Sub-grader \`${e.name}\` (${e.sourceType}) converted as ${e.fidelity}.`)),n}let f=Object.values(d).reduce((e,t)=>e+t,0)||1;for(let e of l){let t=d[u.get(e)]??0;if(t!==0){for(let n of e.assertions)c.push({...n,weight:t});o.push(`Sub-grader \`${e.name}\` (${e.sourceType}): ${e.fidelity}; weight ${t}.`),o.push(...e.notes.map(t=>`  - ${e.name}: ${t}`))}}let p=typeof e.pass_threshold==`number`?e.pass_threshold/f:.5;return typeof e.pass_threshold!=`number`&&o.push(`No pass_threshold on the multi grader; defaulted to 0.5 of the weighted score. Verify.`),o.push(`\`${a}\` becomes a weighted average (weights normalized by ${Number(f.toFixed(4))}) inside a promptfoo \`assert-set\`; threshold ${Number(p.toFixed(4))}.`),{name:t,sourceType:`multi`,fidelity:l.some(e=>e.fidelity===`manual`)?`manual`:l.some(e=>e.fidelity===`approximate`)?`approximate`:`exact`,assertions:[{type:`assert-set`,metric:t,threshold:Number(p.toFixed(4)),assert:c}],files:s,notes:o}}function kr(e,t=mr()){let n=hr(t,String(e.name??e.id??e.type??`grader`));switch(e.type){case`string_check`:case`string-check-grader`:return yr(e,n);case`text_similarity`:case`text-similarity-grader`:return Sr(e,n);case`label_model`:case`label-model-grader`:return wr(e,n);case`score_model`:case`score-model-grader`:return Tr(e,n);case`python`:case`python-grader`:return Er(e,n,n);case`multi`:case`multi-grader`:return Or(e,n,t);default:return _r(n,String(e.type??`unknown`),`Unsupported grader type "${String(e.type)}".`,e)}}var Ar=`2026-11-10`,jr=`https://developers.openai.com/api/docs/deprecations`,Mr=[{ids:[`gpt-4o-2024-08-06`,`gpt-4o-2024-11-20`,`gpt-4o-mini-2024-07-18`,`gpt-4.1-2025-04-14`,`gpt-4.1-mini-2025-04-14`],date:`2027-01-14`,replacement:`gpt-6-luna`},{ids:[`gpt-5`,`gpt-5-2025-08-07`,`o3`,`o3-2025-04-16`,`gpt-5-pro`,`gpt-5-pro-2025-10-06`,`o3-pro`,`o3-pro-2025-06-10`],date:`2026-12-11`,replacement:`gpt-5.6-sol`},{ids:[`gpt-5-mini`,`gpt-5-mini-2025-08-07`],date:`2026-12-11`,replacement:`gpt-5.6-terra`},{ids:[`gpt-5-nano`,`gpt-5-nano-2025-08-07`],date:`2026-12-11`,replacement:`gpt-5.6-luna`},{ids:[`gpt-5.1`,`gpt-5.1-2025-11-13`,`gpt-5.3-codex`],date:`2027-04-01`,replacement:`gpt-6-sol`},{ids:[`gpt-5.4-nano`,`gpt-5.4-nano-2026-03-17`],date:`2027-04-01`,replacement:`gpt-6-luna`},{ids:[`tts-1`,`tts-1-hd`,`gpt-4o-mini-tts`,`gpt-4o-mini-tts-2025-03-20`,`gpt-4o-mini-tts-2025-12-15`],date:`2027-01-06`,replacement:`gpt-realtime-2.1-mini`},{ids:[`whisper-1`,`gpt-4o-transcribe`,`gpt-4o-mini-transcribe`,`gpt-4o-transcribe-diarize`],date:`2027-02-26`,replacement:`gpt-live-transcribe or gpt-transcribe`},{ids:[`gpt-image-1-mini`,`gpt-image-1.5`,`chatgpt-image-latest`],date:`2026-12-01`,replacement:`gpt-image-2.6-sunburst or gpt-image-2.6-flare`},{ids:[`gpt-image-2`,`gpt-image-2-2026-04-21`],date:`2027-02-10`,replacement:`gpt-image-2.6-sunburst or gpt-image-2.6-flare`},{ids:[`gpt-5.5-cyber-preview`],date:`2027-02-01`},{ids:[`gpt-3.5-turbo-0125`,`gpt-4-0613`,`gpt-4-1106-preview`,`gpt-4-turbo`,`gpt-4o-2024-05-13`,`o1-2024-12-17`,`o3-mini-2025-01-31`,`o4-mini-2025-04-16`],date:`2026-10-23`,replacement:`gpt-5.6-sol (gpt-5.6-terra for mini models)`},{ids:[`gpt-4.1-nano`,`gpt-4.1-nano-2025-04-14`],date:`2026-10-23`,replacement:`gpt-5.6-luna`},{ids:[`gpt-3.5-turbo-instruct`,`babbage-002`,`davinci-002`,`gpt-3.5-turbo-1106`],date:`2026-09-28`,replacement:`gpt-5.6-terra`}];function Nr(e,t=new Date){if(!e)return;let n=e.trim();for(let e of Mr)if(e.ids.includes(n))return{model:n,date:e.date,replacement:e.replacement,alreadyShutDown:new Date(e.date+`T00:00:00Z`).getTime()<=t.getTime()}}function Pr(e){if(!e)return;let t=e.match(/[a-z0-9][a-z0-9._-]*/i);return t?t[0]:void 0}var Fr=`# yaml-language-server: $schema=https://promptfoo.dev/config-schema.json
`,Ir=e=>nr(e,{lineWidth:0});function Lr(e,t){let n=new Map;for(let e of t)for(let t of e.results??[]){let e=String(t.name??`grader`),r=n.get(e)??{passed:0,total:0,sum:0};r.total++,t.passed&&r.passed++,typeof t.score==`number`&&(r.sum+=t.score),n.set(e,r)}let r=[...n.entries()].map(([e,t])=>({name:e,passed:t.passed,total:t.total,meanScore:t.total?t.sum/t.total:void 0}));!r.length&&Array.isArray(e.per_testing_criteria_results)&&(r=e.per_testing_criteria_results.map(e=>({name:String(e.testing_criteria),passed:e.passed??0,total:(e.passed??0)+(e.failed??0)})));let i=e.data_source??{};return{id:String(e.id),name:e.name??void 0,model:e.model??i.model??void 0,dataSourceType:i.type,sourceType:i.source?.type,createdAt:e.created_at,status:e.status,resultCounts:e.result_counts??void 0,perGrader:r,outputItemCount:t.length}}function Rr(e){return e&&typeof e.item==`object`&&e.item!==null?{item:e.item,sample:e.sample}:{item:e}}function zr(e,t){let n=t.data_source?.source??{};if(n.type===`file_content`&&Array.isArray(n.content)&&n.content.length)return{rows:n.content.map(Rr),origin:`inline file_content of run ${t.id}`};if(n.type===`file_id`&&n.id){let t=e.datasets[n.id];if(t?.length)return{rows:t.map(Rr),origin:`dataset file ${n.id}`}}let r=e.datasets[`${t.id}.from_output_items`];if(r?.length)return{rows:r.map(Rr),origin:`rebuilt rows of run ${t.id} (from_output_items file)`};let i=e.outputItems[t.id];if(i?.length){let e=i.filter(e=>e.datasource_item).map(e=>Rr(e.datasource_item));if(e.length)return{rows:e,origin:`datasource_item values from the output items of run ${t.id}`}}}function Br(e,t){let n=[],r=e?.data_source;if(r?.type===`jsonl`)return{mode:`echo`,notes:["This eval grades pre-computed outputs (`jsonl` data source): no model is called. Each test's `sample_output_text` var is echoed back as the output via promptfoo's `echo` provider."]};let i=r?.input_messages;if(i?.type===`template`&&Array.isArray(i.template)){let e=i.template.map(e=>({role:e.role===`developer`?`system`:String(e.role??`user`),content:ar(gr(e.content))}));return i.template.some(e=>e.role===`developer`)&&n.push("`developer` messages were written as `system` (equivalent for OpenAI models; also valid for other providers)."),(JSON.stringify(i.template).includes(`input_image`)||JSON.stringify(i.template).includes(`input_audio`))&&n.push(`Image/audio inputs in the template were replaced by a text placeholder. Re-add them with promptfoo's media support.`),{mode:`chat`,messages:e,notes:n}}if(i?.type===`item_reference`){let e=String(i.item_reference).replace(/^item\./,``);return n.push(`The run used \`item_reference\` (${i.item_reference}), a pre-built message trajectory. promptfoo prompt files cannot expand that automatically; the prompt is a single user message with {{ ${e} }}. Provide a prompt function if the item holds a message array.`),{mode:`chat`,messages:[{role:`user`,content:`{{ ${e} }}`}],notes:n}}return n.push(`No input message template was found (the run may have used stored completions or logs, which have no prompt to export). A placeholder prompt was written: edit prompts/main.json.`),{mode:`fallback`,messages:[{role:`user`,content:`{{ ${t??`input`} }}`}],notes:n}}function Vr(e){let t=e.data_source?.sampling_params??{},n={},r=e.data_source?.type===`responses`;typeof t.temperature==`number`&&(n.temperature=t.temperature),typeof t.top_p==`number`&&(n.top_p=t.top_p);let i=t.max_completion_tokens??t.max_completions_tokens;return r?(typeof i==`number`&&(n.max_output_tokens=i),t.reasoning_effort&&(n.reasoning={effort:t.reasoning_effort}),t.text?.format&&(n.response_format=t.text.format)):(typeof t.seed==`number`&&(n.seed=t.seed),typeof i==`number`&&(n.max_completion_tokens=i),t.reasoning_effort&&(n.reasoning_effort=t.reasoning_effort),t.response_format&&t.response_format.type!==`text`&&(n.response_format=t.response_format)),n}function Hr(e,t){typeof e.provider==`string`&&(e.provider=t(e.provider));for(let n of e.assert??[])Hr(n,t)}var Ur={exact:0,approximate:1,manual:2},Wr=e=>e.reduce((e,t)=>Ur[t]>Ur[e]?t:e,`exact`),Gr=e=>typeof e==`number`?new Date(e*1e3).toISOString().slice(0,10):`?`;function Kr(e,t={}){let n=t.now??new Date,r=t.providerPrefix??`openai`,i={files:[],warnings:[],evals:[]},a=new Set;for(let o of e){let e=o.evalObj,s=[],c=dr(String(e.name??e.id??`eval`),`eval`);a.has(c)&&(c=`${c}-${dr(String(e.id)).slice(-8)}`),a.add(c);let l=[],u=(e,t)=>l.push({path:`${c}/${e}`,content:t}),d=mr(),f=Array.isArray(e.testing_criteria)?e.testing_criteria:[],p=f.map(e=>kr(e,d));f.length||s.push(`The eval has no testing_criteria, so there is nothing to assert.`);let m=[...o.runs].sort((e,t)=>(e.created_at??0)-(t.created_at??0)),h=m.map(e=>Lr(e,o.outputItems[e.id]??[])),g=[...m].reverse(),_=[],v=`none`,y;for(let e of g){let t=zr(o,e);if(t){_=t.rows,v=t.origin,y=e;break}}_.length||s.push("No dataset rows could be recovered (no inline content, dataset file, or output-item `datasource_item`). tests.yaml is empty: add test cases.");let b=y?.data_source?.source?.type;_.length&&(b===`stored_completions`||b===`responses`||e.data_source_config?.type===`logs`||e.data_source_config?.type===`stored_completions`)&&s.push(`This eval sampled from stored completions / logs. Test vars were recovered from output items, which only cover the items that were actually graded.`);let x=Br(g.find(e=>e.data_source?.input_messages||e.data_source?.type===`jsonl`)??g[0],_[0]?Object.keys(_[0].item)[0]:void 0);s.push(...x.notes);let S=[],ee=[],te=e=>{let r=Nr(e,n);if(!r)return e;let i=r.alreadyShutDown?`shut down on ${r.date}`:`shuts down on ${r.date}`;if(ee.push(`${e} (${i}${r.replacement?`; OpenAI recommends ${r.replacement}`:``})`),t.replaceDeprecated){let e=Pr(r.replacement);if(e)return e}return e};if(x.mode===`echo`)S.push({id:`echo`,label:`echo (pre-computed outputs)`});else{let e=new Set;for(let t of g){let n=t.data_source?.type;if(n!==`completions`&&n!==`responses`)continue;let i=t.data_source?.model??t.model??void 0;if(!i||e.has(`${n}:${i}`))continue;e.add(`${n}:${i}`);let a=te(i),o={id:`${r}:${n===`responses`?`responses`:`chat`}:${a}`,label:a===i?i:`${a} (was ${i})`},s=Vr(t);Object.keys(s).length&&(o.config=s),S.push(o)}S.length||(s.push("No sampled model found in any run. A placeholder provider was written: set `providers` in promptfooconfig.yaml."),S.push({id:`${r}:chat:REPLACE_WITH_MODEL`}))}let C=new Set;for(let e of p)for(let t of e.assertions)Hr(t,e=>{let t=e.match(/^openai:chat:(.+)$/);return t?(C.add(t[1]),`${r}:chat:${te(t[1])}`):e});let w=x.mode===`echo`,T=_.map((e,t)=>{let n={...e.item};if(w){let t=e.sample?.output_text??e.item.output_text??e.sample?.output??``;n.sample_output_text=typeof t==`string`?t:JSON.stringify(t)}return{description:`item ${t+1}`,vars:n}}),E=p.flatMap(e=>e.assertions),D=JSON.stringify(E).includes(`"type":"similar"`),ne=w?`{{ sample_output_text }}`:`file://prompts/main.json`;u(`promptfooconfig.yaml`,Fr+Ir({description:`Migrated from OpenAI eval ${e.id}${e.name?` ("${e.name}")`:``}`,prompts:[ne],providers:S,defaultTest:{...D?{options:{provider:{embedding:{id:`${r}:embedding:text-embedding-3-large`}}}}:{},assert:E},tests:`file://tests.yaml`})),u(`tests.yaml`,T.length?Ir(T):`[]
`),w||u(`prompts/main.json`,JSON.stringify(x.messages,null,2)+`
`);for(let e of p)for(let t of e.files)u(t.path,t.content);let O={evalId:e.id,generatedFrom:`OpenAI Evals export`,runs:h};u(`baseline.json`,JSON.stringify(O,null,2)+`
`);let k=[...s],A={id:String(e.id),name:String(e.name??e.id),folder:c,graders:p,runs:h,testCount:T.length,deprecatedModels:[...new Set(ee)]};u(`MIGRATION_REPORT.md`,Yr({ev:e,info:A,origin:v,warnings:k,judgeModels:[...C],now:n,usesSimilar:D})),i.files.push(...l),i.evals.push(A),i.warnings.push(...s.map(e=>`[${c}] ${e}`))}return i.files.push({path:`MIGRATION_REPORT.md`,content:Xr(i,n,t)}),i.files.push({path:`README.md`,content:Zr(i)}),i}var qr={exact:`exact`,approximate:`approximate`,manual:`MANUAL`},Jr=e=>e.replace(/\|/g,`\\|`).replace(/\n/g,` `);function Yr(e){let{ev:t,info:n,origin:r,warnings:i,now:a}=e,o=[];o.push(`# Migration report: ${n.name}`,``),o.push(`- Source eval id: \`${n.id}\``),o.push(`- Generated: ${a.toISOString().slice(0,10)} by openai-exit-kit`),o.push(`- Test cases written: **${n.testCount}** (origin: ${r})`),o.push(`- Runs in the export: ${n.runs.length}`),o.push(`- Data source config type: \`${t.data_source_config?.type??`unknown`}\``,``),o.push(`## Graders`,``),o.push(`| Grader | OpenAI type | Fidelity | promptfoo |`,`| --- | --- | --- | --- |`);for(let e of n.graders)o.push(`| \`${e.name}\` | ${e.sourceType} | **${qr[e.fidelity]}** | ${Jr(e.assertions.map(e=>e.type).join(`, `))} |`);o.push(``,`Fidelity key: **exact** = same pass/fail logic; **approximate** = same intent, different implementation (scores and pass rates will move; re-baseline); **MANUAL** = a deliberately failing placeholder was written and you must replace it.`,``);for(let e of n.graders){o.push(`### \`${e.name}\` (${e.sourceType}, ${qr[e.fidelity]})`,``);for(let t of e.notes)o.push(t.startsWith(`  - `)?t:`- ${t}`);o.push(``)}if(n.deprecatedModels.length){o.push(`## Models that are being shut down`,``);for(let e of n.deprecatedModels)o.push(`- ${e}`);o.push(``,`Source: ${jr}, snapshot read ${Ar}. This is a point-in-time table; confirm on the page or via \`GET /v1/models\` (\`shutdown_date\`). Re-run with \`--replace-deprecated\` to swap in OpenAI's recommended replacement ids.`,``)}if(i.length){o.push(`## Warnings and things that do not carry over`,``);for(let e of i)o.push(`- ${e}`);o.push(``)}if(o.push(`## Baseline from your OpenAI runs`,``),!n.runs.length)o.push(`No run objects in the export, so there is no baseline to compare against.`,``);else{o.push(`| Run | Model | Created | Items | Grader | Passed / total | Mean score |`,`| --- | --- | --- | --- | --- | --- | --- |`);for(let e of n.runs){e.perGrader.length||o.push(`| \`${e.id}\` | ${e.model??`-`} | ${Gr(e.createdAt)} | ${e.outputItemCount} | - | - | - |`);for(let t of e.perGrader)o.push(`| \`${e.id}\` | ${e.model??`-`} | ${Gr(e.createdAt)} | ${e.outputItemCount} | ${Jr(t.name)} | ${t.passed} / ${t.total} | ${t.meanScore===void 0?`-`:t.meanScore.toFixed(3)} |`)}o.push(``,`These are historical numbers from OpenAI's graders. Do not expect promptfoo to reproduce them exactly: judge, similarity and embedding graders will differ.`,``)}return o.push(`## Run it`,``,"```bash",`# no API key needed to validate:`,`npx promptfoo validate config -c ${n.folder}/promptfooconfig.yaml`,``,`# a fresh run (this calls the models in the config, so it needs OPENAI_API_KEY and costs money):`,`npx promptfoo eval -c ${n.folder}/promptfooconfig.yaml --no-cache`,`npx promptfoo view`,"```",``),o.push(`## Parity check (do this before you trust the new suite)`,``,`1. Run the migrated eval against the same model and data as your last good OpenAI run.`,`2. Compare case by case, not only in aggregate. Classify each difference as: harness difference, grader translation difference, or genuine output difference.`,`3. Re-tune any threshold on an approximate grader, then record the new numbers as your baseline.`,``),o.join(`
`)}function Xr(e,t,n){let r=[];if(r.push(`# OpenAI Evals to promptfoo: migration report`,``),r.push(`Generated ${t.toISOString().slice(0,10)} by openai-exit-kit${n.replaceDeprecated?` (deprecated models replaced)`:``}.`,``),r.push("OpenAI's deprecations page lists Evals, Agent Builder and the `v1/prompts` API for shutdown on 2026-11-30 (https://developers.openai.com/api/docs/deprecations). Anything you have not exported by then is gone.",``),r.push(`## Summary`,``),!e.evals.length)r.push(`No evals were found in the input.`,``);else{r.push(`| Eval | Folder | Tests | Graders (exact / approx / manual) | Runs | Models being shut down |`,`| --- | --- | --- | --- | --- | --- |`);for(let t of e.evals){let e={exact:0,approximate:0,manual:0};for(let n of t.graders)e[n.fidelity]++;r.push(`| ${Jr(t.name)} | \`${t.folder}/\` | ${t.testCount} | ${e.exact} / ${e.approximate} / ${e.manual} | ${t.runs.length} | ${t.deprecatedModels.length?Jr(t.deprecatedModels.join(`; `)):`none found`} |`)}r.push(``);let t=e.evals.flatMap(e=>e.graders.map(e=>e.fidelity));r.push(`Overall: worst fidelity across all graders is **${qr[Wr(t.length?t:[`exact`])]}**.`,``)}if(r.push(`## What this tool did and did not do`,``,`- Read your exported eval definitions, run objects, output items and datasets. Nothing was uploaded anywhere.`,"- Wrote one promptfoo project per eval (`promptfooconfig.yaml`, `tests.yaml`, `prompts/`, `graders/`).",`- Did **not** call any model or API. No scores were computed.`,`- Did **not** migrate Agent Builder workflows (export those from the Agent Builder UI via Code, then Agents SDK) or hosted features that have no promptfoo equivalent.`,``),e.warnings.length){r.push(`## All warnings`,``);for(let t of e.warnings)r.push(`- ${t}`);r.push(``)}return r.join(`
`)}function Zr(e){let t=[`# Migrated eval projects`,``,"Generated by openai-exit-kit. Start with `MIGRATION_REPORT.md`.",``,"```bash"];for(let n of e.evals)t.push(`npx promptfoo validate config -c ${n.folder}/promptfooconfig.yaml`);return t.push("```",``,"Validation does not call any model. `promptfoo eval` does (and needs your provider API keys).",``),t.join(`
`)}function Qr(e){let t=[],n=0;for(let r of e.split(/\r?\n/)){let e=r.trim();if(e)try{let r=JSON.parse(e);r&&typeof r==`object`?t.push(r):n++}catch{n++}}return{rows:t,errors:n}}var $r=e=>e.split(/[\\/]/).pop()??e,ei=e=>$r(e).replace(/\.(jsonl|json|txt|md)$/i,``);function ti(e){return!e||typeof e!=`object`?`other`:e.object===`eval`||Array.isArray(e.testing_criteria)&&(e.data_source_config||e.name)?`eval`:e.object===`eval.run`||e.eval_id&&e.data_source&&(e.status||e.result_counts)?`run`:e.object===`eval.run.output_item`||Array.isArray(e.results)&&e.datasource_item?`output_item`:ni(e)?`prompt`:`other`}function ni(e){return!e||typeof e!=`object`||Array.isArray(e)?!1:e.object===`prompt`||typeof e.id==`string`&&e.id.startsWith(`pmpt_`)?!0:!!((typeof e.instructions==`string`||Array.isArray(e.messages)||Array.isArray(e.input)||Array.isArray(e.versions)||typeof e.template==`string`||typeof e.text==`string`&&e.variables)&&(e.name||e.id||e.versions))}function ri(e){return Array.isArray(e)?e.flatMap(ri):e&&typeof e==`object`&&e.object===`list`&&Array.isArray(e.data)||e&&typeof e==`object`&&Array.isArray(e.data)&&e.data.every(e=>e&&typeof e==`object`)&&!e.testing_criteria?e.data:e&&typeof e==`object`?[e]:[]}function ii(e){let t=[],n=[],r=new Map,i=[],a=[],o={},s=[],c=[];for(let l of e){let e=$r(l.name);if(/^index\.json$/i.test(e)||/^manifest\.json$/i.test(e))try{let e=JSON.parse(l.text);Array.isArray(e?.warnings)&&e.warnings.length&&t.push(...e.warnings.map(e=>`export warning: ${e}`))}catch{}else if(/\.(txt|md)$/i.test(e))/^(readme|migration_report|launch)/i.test(e)?n.push(l.name):c.push({name:ei(e),text:l.text});else if(/\.jsonl$/i.test(e)){let{rows:c,errors:u}=Qr(l.text);if(u&&t.push(`${l.name}: ${u} line(s) were not valid JSON and were skipped.`),!c.length){n.push(l.name);continue}let d=c.map(ti);if(d.every(e=>e===`output_item`)){a.push(...c);continue}if(d.every(e=>e===`run`)){i.push(...c);continue}if(d.every(e=>e===`eval`)){for(let e of c)r.set(e.id??`eval_${r.size}`,e);continue}if(d.every(e=>e===`prompt`)){s.push(...c);continue}let f=ei(e).split(`.`)[0];o[f]=[...o[f]??[],...c],/\.from_output_items$/i.test(ei(e))&&(o[ei(e)]=c)}else if(/\.json$/i.test(e)){let e;try{e=JSON.parse(l.text)}catch(e){t.push(`${l.name}: not valid JSON (${e.message}).`);continue}let o=ri(e),c=!1;for(let e of o){let t=ti(e);t===`eval`?(r.set(e.id??`eval_${r.size}`,e),c=!0):t===`run`?(i.push(e),c=!0):t===`output_item`?(a.push(e),c=!0):t===`prompt`&&(s.push(e),c=!0)}c||n.push(l.name)}else n.push(l.name)}let l=[],u=i.filter(e=>!r.has(e.eval_id));u.length&&t.push(`${u.length} run(s) reference evals that are not in the input (${[...new Set(u.map(e=>e.eval_id))].join(`, `)}). Add the eval.json files.`);let d={};for(let e of a){let t=e.run_id??`unknown`;(d[t]??=[]).push(e)}for(let[e,t]of r){let n=i.filter(t=>t.eval_id===e).sort((e,t)=>(e.created_at??0)-(t.created_at??0)),r={};for(let e of n)d[e.id]&&(r[e.id]=d[e.id]);if(!n.length)for(let[t,n]of Object.entries(d))n.some(t=>t.eval_id===e)&&(r[t]=n);l.push({evalObj:{...t,id:e},runs:n,outputItems:r,datasets:o})}let f=new Set(l.flatMap(e=>Object.keys(e.outputItems))),p=Object.keys(d).filter(e=>!f.has(e));return p.length&&t.push(`Output items for ${p.length} run(s) could not be linked to an eval: ${p.slice(0,5).join(`, `)}${p.length>5?`, ...`:``}.`),{bundles:l,promptObjects:s,promptTexts:c,warnings:t,ignored:n}}var ai=/\{\{\s*([^{}]+?)\s*\}\}/g,oi=new Set(`break.case.catch.class.const.continue.debugger.default.delete.do.else.enum.export.extends.false.finally.for.function.if.import.in.instanceof.new.null.return.super.switch.this.throw.true.try.typeof.var.void.while.with.yield.let.static.implements.interface.package.private.protected.public.await.async.of.type`.split(`.`)),si=new Set(`False.None.True.and.as.assert.async.await.break.class.continue.def.del.elif.else.except.finally.for.from.global.if.import.in.is.lambda.nonlocal.not.or.pass.raise.return.try.while.with.yield.match.case`.split(`.`));function ci(e){return e.replace(/([a-z0-9])([A-Z])/g,`$1 $2`).split(/[^A-Za-z0-9]+/).filter(Boolean)}var li=e=>{let t=ci(e).map(e=>e.toLowerCase()).map((e,t)=>t===0?e:e[0].toUpperCase()+e.slice(1)).join(``);return(!t||/^[0-9]/.test(t))&&(t=`v`+t),oi.has(t)?t+`_`:t},ui=e=>{let t=ci(e).map(e=>e[0].toUpperCase()+e.slice(1).toLowerCase()).join(``);return/^[0-9]/.test(t)||!t?`P`+t:t},di=e=>{let t=ci(e).map(e=>e.toLowerCase()).join(`_`);return(!t||/^[0-9]/.test(t))&&(t=`v_`+t),si.has(t)?t+`_`:t};function fi(e){return e.trim().replace(/[^A-Za-z0-9_]+/g,`_`).replace(/^_+|_+$/g,``)||`value`}function pi(e){let t=new Set;for(let n of e.matchAll(ai))t.add(fi(n[1]));return[...t]}function mi(e,t){let n=[],r=e=>({role:e.role===`developer`?`system`:String(e.role??`user`),content:gr(e.content??e.text)});if(Array.isArray(e.messages))n.push(...e.messages.map(r));else{typeof e.instructions==`string`&&n.push({role:`system`,content:e.instructions}),Array.isArray(e.input)?n.push(...e.input.map(r)):typeof e.input==`string`&&n.push({role:`user`,content:e.input});for(let t of[`template`,`text`,`content`,`prompt`])!n.length&&typeof e[t]==`string`&&n.push({role:`system`,content:e[t]})}n.some(e=>e.role===`system`)&&JSON.stringify(e).includes(`"developer"`)&&t.push("`developer` messages were written as `system` (equivalent for OpenAI models).");let i=JSON.stringify(e);return(i.includes(`input_image`)||i.includes(`input_file`)||i.includes(`input_audio`))&&t.push(`Image/file/audio parts were dropped; only text was converted.`),n.filter(e=>e.content!==``)}function hi(e){let t={},n=[],r=e.variables;if(Array.isArray(r))n=r.map(e=>typeof e==`string`?e:String(e?.name??``)).filter(Boolean);else if(r&&typeof r==`object`){n=Object.keys(r);for(let[e,n]of Object.entries(r))n!==null&&typeof n!=`object`&&(t[e]=n)}return{names:n.map(fi),examples:t}}function gi(e,t=`prompt`){let n=String(e.id??e.prompt_id??t),r=String(e.name??e.title??(n.startsWith(`pmpt_`)?t:n)),i=Array.isArray(e.versions)&&e.versions.length?e.versions:[e],a=i.map((t,n)=>{let r=[],a=mi(t,r),o=hi(t.variables===void 0?e:t),s=pi(a.map(e=>e.content).join(`
`)),c=[...new Set([...o.names,...s])],l=s.filter(e=>o.names.length&&!o.names.includes(e));l.length&&r.push(`Placeholders used but not declared in \`variables\`: ${l.join(`, `)}.`);let u=o.names.filter(e=>!s.includes(e));return u.length&&r.push(`Variables declared but never used in the text: ${u.join(`, `)}.`),/\{\{[^}]*[|(][^}]*\}\}/.test(a.map(e=>e.content).join(`
`))&&r.push(`Some placeholders contain filters or expressions; they were turned into plain variables. Check them.`),a.length||r.push(`No message text found in this version.`),{version:String(t.version??t.id??t.number??(i.length===1?e.version??e.latest_version??`1`:n+1)),messages:a,variables:c,examples:o.examples,model:typeof t.model==`string`?t.model:typeof e.model==`string`?e.model:void 0,notes:r}}),o=e.latest_version??e.default_version??e.latest,s=o!==void 0&&a.some(e=>e.version===String(o))?String(o):a[a.length-1].version;return{id:n,name:r,description:typeof e.description==`string`?e.description:void 0,versions:a,latest:s}}var _i=e=>e.replace(/[^A-Za-z0-9]+/g,`_`).replace(/^_+|_+$/g,``)||`0`,vi=e=>e.replace(/\\/g,`\\\\`).replace(/`/g,"\\`").replace(/\$\{/g,"\\${");function yi(e,t){let n=``,r=0;for(let i of e.matchAll(ai)){let a=i.index??0;n+=vi(e.slice(r,a))+"${"+(t.get(fi(i[1]))??`undefined`)+`}`,r=a+i[0].length}return"`"+n+vi(e.slice(r))+"`"}function bi(e){return JSON.stringify(e).slice(1,-1)}function xi(e,t){let n=``,r=0,i=e=>bi(e.replace(/\{/g,`{{`).replace(/\}/g,`}}`));for(let a of e.matchAll(ai)){let o=a.index??0;n+=i(e.slice(r,o))+`{`+(t.get(fi(a[1]))??`None`)+`}`,r=o+a[0].length}return`f"`+n+i(e.slice(r))+`"`}function Si(e){let t=ui(e.name),n=[];n.push(`// Generated by openai-exit-kit from prompt object ${JSON.stringify(e.id)} (${JSON.stringify(e.name)}).`),n.push("// OpenAI's `prompt: { id, version, variables }` is going away (v1/prompts shuts down 2026-11-30)."),n.push("// Keep this file in your repo, review prompt changes in PRs, and pass the result as `input`.",``),n.push(`export interface Message { role: "system" | "user" | "assistant"; content: string }`,``);for(let r of e.versions){let i=new Map(r.variables.map(e=>[e,li(e)])),a=`${t}V${_i(r.version)}Vars`,o=`build${t}V${_i(r.version)}`;for(let e of r.notes)n.push(`// NOTE (version ${r.version}): ${e}`);if(r.variables.length){n.push(`export interface ${a} {`);for(let e of r.variables){let t=r.examples[e];n.push(`  ${i.get(e)}: string;${t===void 0?``:` // e.g. ${JSON.stringify(t)}`}${i.get(e)===e?``:` // prompt variable "${e}"`}`)}n.push(`}`,``)}let s=r.variables.length?`{ ${r.variables.map(e=>i.get(e)).join(`, `)} }: ${a}`:``;n.push(`/** Version ${JSON.stringify(r.version)} of ${JSON.stringify(e.name)}. */`),n.push(`export function ${o}(${s}): Message[] {`,`  return [`);for(let e of r.messages)n.push(`    { role: ${JSON.stringify(e.role)}, content: ${yi(e.content,i)} },`);n.push(`  ];`,`}`,``),r.model&&n.push(`export const ${o.replace(/^build/,`model`)} = ${JSON.stringify(r.model)};`,``)}let r=e.versions.find(t=>t.version===e.latest)??e.versions[e.versions.length-1];n.push(`/** Latest version (${JSON.stringify(r.version)}). */`),n.push(`export const build${t} = build${t}V${_i(r.version)};`),r.variables.length&&n.push(`export type ${t}Vars = ${t}V${_i(r.version)}Vars;`),n.push(``,`/* Usage:`);let i=r.variables.map(e=>`${li(e)}: ${JSON.stringify(r.examples[e]??`<${e}>`)}`).join(`, `);return n.push(` *   const response = await client.responses.create({`),n.push(` *     model: ${JSON.stringify(r.model??`YOUR_MODEL`)},`),n.push(` *     input: build${t}(${r.variables.length?`{ ${i} }`:``}),`),n.push(` *   });`,` */`,``),n.join(`
`)}function Ci(e){let t=di(e.name),n=[];n.push(`"""Generated by openai-exit-kit from prompt object ${JSON.stringify(e.id)} (${JSON.stringify(e.name)}).`,``),n.push("OpenAI's `prompt={'id', 'version', 'variables'}` is going away (v1/prompts shuts down 2026-11-30)."),n.push("Keep this file in your repo, review prompt changes in PRs, and pass the result as `input`.",`"""`,``),n.push(`from __future__ import annotations`,``);for(let r of e.versions){let i=new Map(r.variables.map(e=>[e,di(e)])),a=`build_${t}_v${_i(r.version).toLowerCase()}`;n.push(``);let o=r.variables.length?`*, `+r.variables.map(e=>`${i.get(e)}: str`).join(`, `):``;n.push(`def ${a}(${o}) -> list[dict[str, str]]:`),n.push(`    """Version ${JSON.stringify(r.version)} of ${JSON.stringify(e.name)}."""`);for(let e of r.notes)n.push(`    # NOTE: ${e}`);n.push(`    return [`);for(let e of r.messages)n.push(`        {"role": ${JSON.stringify(e.role)}, "content": ${xi(e.content,i)}},`);n.push(`    ]`,``),r.model&&n.push(`${a.replace(/^build_/,``).toUpperCase()}_MODEL = ${JSON.stringify(r.model)}`,``)}let r=e.versions.find(t=>t.version===e.latest)??e.versions[e.versions.length-1];return n.push(``,`# Latest version (${JSON.stringify(r.version)}).`),n.push(`build_${t} = build_${t}_v${_i(r.version).toLowerCase()}`,``),n.join(`
`)}function wi(e,t=[]){let n=[],r=[];for(let t of e)t&&typeof t==`object`&&!Array.isArray(t)&&!ni(t)?n.push(`Skipped an object that does not look like a prompt object.`):r.push(t);for(let e of t)r.push({id:e.name,name:e.name,instructions:e.text});let i=r.map((e,t)=>gi(e,`prompt_${t+1}`)),a=[],o=new Set,s=[];for(let e of i){let t=dr(e.name,`prompt`);o.has(t)&&(t+=`-${dr(e.id).slice(-6)}`),o.add(t),a.push({path:`ts/${t}.ts`,content:Si(e)}),a.push({path:`py/${t.replace(/-/g,`_`)}.py`,content:Ci(e)});let r=ui(e.name);s.push({id:e.id,name:e.name,latest:e.latest,ts:`ts/${t}.ts`,py:`py/${t.replace(/-/g,`_`)}.py`,versions:e.versions.map(t=>({version:t.version,variables:t.variables,tsFunction:`build${r}V${_i(t.version)}`,pyFunction:`build_${di(e.name)}_v${_i(t.version).toLowerCase()}`,model:t.model??null}))});for(let t of e.versions)for(let r of t.notes)n.push(`${e.name} v${t.version}: ${r}`);e.versions.some(e=>!e.messages.length)&&n.push(`${e.name}: a version has no messages; check the input shape.`)}return a.push({path:`prompts-manifest.json`,content:JSON.stringify(s,null,2)+`
`}),a.push({path:`MIGRATION_PROMPTS.md`,content:Ti(i,s,n)}),{files:a,prompts:i,warnings:n}}function Ti(e,t,n){let r=[`# Prompt object migration`,``,"OpenAI's guide says to move prompt content into your code, replace variables with function arguments, and pass messages as `input` to the Responses API (https://developers.openai.com/api/docs/guides/prompting/migrate-from-prompt-object). This folder does the mechanical part.",``,`## What was converted`,``,`| Prompt | Id | Versions | Variables (latest) |`,`| --- | --- | --- | --- |`];for(let t of e){let e=t.versions.find(e=>e.version===t.latest)??t.versions[t.versions.length-1];r.push(`| ${t.name} | \`${t.id}\` | ${t.versions.map(e=>e.version).join(`, `)} | ${e.variables.join(`, `)||`-`} |`)}if(r.push(``,`## Replace your call sites`,``,`Before:`,``,"```ts",`client.responses.create({ prompt: { id: "pmpt_...", version: "1", variables: { ... } } })`,"```",``,"After (see `prompts-manifest.json` for the function that matches each id + version):",``,"```ts",`client.responses.create({ model: "...", input: buildYourPrompt({ ... }) })`,"```",``),r.push(`Things the prompt object carried that are **not** in the generated code unless your export included them: the model, tools, reasoning effort and response format that were stored with the prompt. Set those explicitly in your API call.`,``),r.push(`Static text first, dynamic text last keeps prompt-cache hits (OpenAI's guide notes cache hits depend on exact prefix matches).`,``),n.length){r.push(`## Warnings`,``);for(let e of n)r.push(`- ${e}`);r.push(``)}return r.push(`## Not covered`,``,"- OpenAI documents no export API for stored prompts. This tool reads JSON you copy from the dashboard or saved yourself, plus plain `.txt`/`.md` prompt files. The accepted shapes are listed in the README.",`- Agent Builder workflows (export those via Code, then Agents SDK in the Agent Builder UI).`,``),r.join(`
`)}function Ei(e,t={}){let n=ii(e),r=[],i=[...n.warnings],a=[];if(n.bundles.length){let e=Kr(n.bundles,t);r.push(...e.files.map(e=>({path:`promptfoo/${e.path}`,content:e.content}))),i.push(...e.warnings);let o=e.evals.reduce((e,t)=>e+t.testCount,0);a.push(`${e.evals.length} eval(s) converted, ${o} test case(s) written.`)}if(n.promptObjects.length||n.promptTexts.length){let e=wi(n.promptObjects,n.promptTexts);r.push(...e.files.map(e=>({path:`prompts-as-code/${e.path}`,content:e.content}))),i.push(...e.warnings),a.push(`${e.prompts.length} prompt(s) converted to TypeScript and Python.`)}return n.bundles.length||n.promptObjects.length||n.promptTexts.length||a.push(`Nothing recognizable was found. Expected eval.json / runs.json / *.output_items.jsonl / dataset *.jsonl, or prompt object JSON.`),n.ignored.length&&i.push(`Ignored files: ${n.ignored.slice(0,8).join(`, `)}${n.ignored.length>8?`, ...`:``}.`),{files:r,warnings:i,summary:a}}var Q=e=>{let t=document.getElementById(e);if(!t)throw Error(`missing #${e}`);return t},Di=Object.assign({"../fixtures/evals-export/eval_fx_news_topics/eval.json":e,"../fixtures/evals-export/eval_fx_news_topics/runs/evalrun_fx_news_1.output_items.jsonl":t,"../fixtures/evals-export/eval_fx_news_topics/runs/evalrun_fx_news_2.output_items.jsonl":n,"../fixtures/evals-export/eval_fx_news_topics/runs.json":r,"../fixtures/evals-export/eval_fx_precomputed/eval.json":i,"../fixtures/evals-export/eval_fx_precomputed/runs/evalrun_fx_pre_1.output_items.jsonl":a,"../fixtures/evals-export/eval_fx_precomputed/runs.json":o,"../fixtures/evals-export/eval_fx_push_summaries/eval.json":s,"../fixtures/evals-export/eval_fx_push_summaries/runs/evalrun_fx_push_1.output_items.jsonl":c,"../fixtures/evals-export/eval_fx_push_summaries/runs.json":l,"../fixtures/evals-export/eval_fx_support_quality/datasets/file-fxSupport01.jsonl":u,"../fixtures/evals-export/eval_fx_support_quality/eval.json":d,"../fixtures/evals-export/eval_fx_support_quality/runs/evalrun_fx_support_1.output_items.jsonl":f,"../fixtures/evals-export/eval_fx_support_quality/runs/evalrun_fx_support_2.output_items.jsonl":p,"../fixtures/evals-export/eval_fx_support_quality/runs.json":m,"../fixtures/evals-export/index.json":h,"../fixtures/prompts/release-notes.txt":g,"../fixtures/prompts/support-reply.prompt.json":_,"../fixtures/prompts/ticket-triage.prompt.json":v}),Oi=[],$,ki,Ai=/\.(json|jsonl|txt|md)$/i;function ji(e,t=!1){let n=e.filter(e=>Ai.test(e.name));Oi=t?[...Oi.filter(e=>!n.some(t=>t.name===e.name)),...n]:n;let r=e.length-n.length;Q(`loaded`).textContent=Oi.length?`${Oi.length} file(s) loaded${r?`, ${r} skipped (not .json/.jsonl/.txt/.md)`:``}.`:`No files loaded.`,Pi()}async function Mi(e){let t=[];for(let n of Array.from(e)){if(!Ai.test(n.name))continue;let e=n.webkitRelativePath,r=e&&e.split(`/`).slice(1).join(`/`)||n.name;t.push({name:r,text:await n.text()})}return t}async function Ni(e,t,n){if(e.isFile){let r=await new Promise((t,n)=>e.file(t,n));Ai.test(r.name)&&n.push({name:t+r.name,text:await r.text()})}else if(e.isDirectory){let r=e.createReader();for(;;){let i=await new Promise((e,t)=>r.readEntries(e,t));if(!i.length)break;for(let r of i)await Ni(r,t+(e.name?e.name+`/`:``),n)}}}function Pi(){let e=Q(`results`);if(!Oi.length){e.hidden=!0,$=void 0;return}try{$=Ei(Oi,{replaceDeprecated:Q(`opt-replace`).checked})}catch(e){$={files:[],warnings:[`Conversion failed: ${e.message}`],summary:[]}}e.hidden=!1,Q(`summary`).replaceChildren(...$.summary.map(e=>Object.assign(document.createElement(`li`),{textContent:e}))),Q(`warnings`).replaceChildren(...$.warnings.map(e=>Object.assign(document.createElement(`li`),{textContent:e}))),Q(`warn-title`).textContent=`Warnings (${$.warnings.length})`,Q(`warn-box`).hidden=$.warnings.length===0,Q(`zip`).disabled=$.files.length===0,Q(`filelist`).replaceChildren(...$.files.map(e=>{let t=document.createElement(`li`),n=document.createElement(`button`);return n.type=`button`,n.textContent=e.path,n.addEventListener(`click`,()=>Fi(e.path)),t.append(n),t}));let t=$.files.find(e=>e.path.endsWith(`promptfoo/MIGRATION_REPORT.md`))??$.files[0];Fi(ki&&$.files.some(e=>e.path===ki)?ki:t?.path)}function Fi(e){ki=e;let t=$?.files.find(t=>t.path===e);Q(`preview-name`).textContent=t?t.path:`-`,Q(`preview`).textContent=t?t.content:``,Q(`dl-one`).disabled=!t;for(let t of Q(`filelist`).querySelectorAll(`button`))t.setAttribute(`aria-current`,String(t.textContent===e))}function Ii(e,t,n){let r=URL.createObjectURL(new Blob([t],{type:n})),i=document.createElement(`a`);i.href=r,i.download=e,document.body.append(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(r),1e3)}Q(`dl-one`).addEventListener(`click`,()=>{let e=$?.files.find(e=>e.path===ki);e&&Ii(e.path.split(`/`).pop()??`file.txt`,e.content,`text/plain`)}),Q(`zip`).addEventListener(`click`,()=>{if(!$)return;let e={};for(let t of $.files)e[t.path]=Se(t.content);Ii(`openai-exit-kit-output.zip`,Ee(e),`application/zip`)}),Q(`pick-files`).addEventListener(`change`,async e=>{let t=e.target;t.files&&ji(await Mi(t.files),!0),t.value=``}),Q(`pick-folder`).addEventListener(`change`,async e=>{let t=e.target;t.files&&ji(await Mi(t.files),!0),t.value=``}),Q(`opt-replace`).addEventListener(`change`,Pi),Q(`clear`).addEventListener(`click`,()=>{ki=void 0,ji([])}),Q(`sample`).addEventListener(`click`,()=>{ji(Object.entries(Di).map(([e,t])=>({name:e.replace(/^\.\.\/fixtures\//,``),text:t})))});var Li=Q(`drop`);for(let e of[`dragenter`,`dragover`])Li.addEventListener(e,e=>{e.preventDefault(),Li.classList.add(`over`)});for(let e of[`dragleave`,`drop`])Li.addEventListener(e,()=>Li.classList.remove(`over`));Li.addEventListener(`drop`,async e=>{e.preventDefault();let t=e.dataTransfer;if(!t)return;let n=[],r=Array.from(t.items??[]).map(e=>e.webkitGetAsEntry?.()).filter(e=>!!e);if(r.length)for(let e of r)await Ni(e,``,n);else n.push(...await Mi(t.files));ji(n,!0)}),Li.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&Q(`pick-files`).click()}),Q(`build-note`).textContent=`Runs entirely in this page. A Content-Security-Policy with connect-src 'none' blocks network requests.`;